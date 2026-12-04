import gleam/int
import gleam/list
import render.{type RenderPath, RenderPath}
import shape.{type Point, Point}

const pixels_per_meter = 45.0

const court_left = 120.0

const floor_y = 500.0

@external(javascript, "./basketball_ffi.mjs", "sin")
fn sin(x: Float) -> Float

@external(javascript, "./basketball_ffi.mjs", "cos")
fn cos(x: Float) -> Float

@external(javascript, "./basketball_ffi.mjs", "sqrt")
fn sqrt(x: Float) -> Float

const gravity = 9.81

const release_height = 2.0

const hoop_height = 3.05

pub type Shot {
  Shot(angle: Int, velocity: Float, distance: Float)
}

pub fn default_shot() -> Shot {
  Shot(52, 8.6, 6.0)
}

fn radians(shot: Shot) -> Float {
  int.to_float(shot.angle) *. 3.14159265 /. 180.0
}

fn vx(shot: Shot) -> Float {
  shot.velocity *. cos(radians(shot))
}

fn vy(shot: Shot) -> Float {
  shot.velocity *. sin(radians(shot))
}

pub fn flight_time(shot: Shot) -> Float {
  let v = vy(shot)

  { v +. sqrt(v *. v +. 2.0 *. gravity *. release_height) } /. gravity
}

pub fn max_height(shot: Shot) -> Float {
  let v = vy(shot)
  release_height +. v *. v /. { 2.0 *. gravity }
}

pub fn height_at_hoop(shot: Shot) -> Float {
  let t = shot.distance /. vx(shot)

  release_height +. vy(shot) *. t -. 0.5 *. gravity *. t *. t
}

pub fn made_shot(shot: Shot) -> Bool {
  let error = height_at_hoop(shot) -. hoop_height
  let t = shot.distance /. vx(shot)
  let descending = vy(shot) -. gravity *. t <. 0.0

  error >=. -0.12 && error <=. 0.12 && descending
}

fn screen_point(x: Float, y: Float) -> Point {
  Point(court_left +. x *. pixels_per_meter, floor_y -. y *. pixels_per_meter)
}

fn trajectory_point(shot: Shot, t: Float) -> Point {
  let x = vx(shot) *. t

  let y = release_height +. vy(shot) *. t -. 0.5 *. gravity *. t *. t

  screen_point(x, y)
}

fn trajectory_points(shot: Shot, index: Int, total: Int) -> List(Point) {
  case index > total {
    True -> []
    False -> {
      let t = flight_time(shot) *. int.to_float(index) /. int.to_float(total)

      [trajectory_point(shot, t), ..trajectory_points(shot, index + 1, total)]
    }
  }
}

fn line(
  x1: Float,
  y1: Float,
  x2: Float,
  y2: Float,
  color: String,
  thickness: Float,
) -> RenderPath {
  RenderPath(
    [screen_point(x1, y1), screen_point(x2, y2)],
    thickness,
    color,
    0.0,
    0.1,
  )
}

pub fn drawing(shot: Shot) -> List(RenderPath) {
  let d = shot.distance

  let court = [
    // Court floor
    line(0.0, 0.0, 16.0, 0.0, "#c99560", 3.0),

    // Support pole
    line(d +. 0.9, 0.0, d +. 0.9, 3.8, "#aaaaaa", 2.0),

    // Backboard
    line(d +. 0.5, 2.9, d +. 0.5, 3.8, "#ffffff", 3.0),

    // Rim
    line(d -. 0.23, 3.05, d +. 0.23, 3.05, "#ff7733", 3.0),

    // Net
    line(d -. 0.23, 3.05, d -. 0.13, 2.65, "#ffffff", 1.0),
    line(d +. 0.23, 3.05, d +. 0.13, 2.65, "#ffffff", 1.0),
    line(d -. 0.13, 2.65, d +. 0.13, 2.65, "#ffffff", 1.0),
    line(d -. 0.23, 3.05, d +. 0.13, 2.65, "#ffffff", 1.0),
    line(d +. 0.23, 3.05, d -. 0.13, 2.65, "#ffffff", 1.0),

    // Shot release position
    line(0.0, 0.0, 0.0, 2.0, "#89ddff", 2.0),
  ]

  let color = case made_shot(shot) {
    True -> "#55dd88"
    False -> "#ffaa33"
  }

  let trajectory =
    RenderPath(
      trajectory_points(shot, 0, 100),
      2.0,
      color,
      0.1,
      flight_time(shot) *. 10.0 +. 0.1,
    )

  list.append(court, [trajectory])
}
