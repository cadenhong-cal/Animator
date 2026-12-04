//# sourceMappingURL=basketball.mjs.map
import * as $int from "../gleam_stdlib/gleam/int.mjs";
import * as $list from "../gleam_stdlib/gleam/list.mjs";
import { sin, cos, sqrt } from "./basketball_ffi.mjs";
import {
  List$Empty$const as $List$Empty$const,
  prepend as listPrepend,
  CustomType as $CustomType,
  divideFloat,
} from "./gleam.mjs";
import * as $render from "./render.mjs";
import { RenderPath } from "./render.mjs";
import * as $shape from "./shape.mjs";
import { Point } from "./shape.mjs";

export class Shot extends $CustomType {
  constructor(angle, velocity, distance) {
    super();
    this.angle = angle;
    this.velocity = velocity;
    this.distance = distance;
  }
}
export const Shot$Shot = (angle, velocity, distance) =>
  new Shot(angle, velocity, distance);
export const Shot$isShot = (value) => value instanceof Shot;
export const Shot$Shot$angle = (value) => value.angle;
export const Shot$Shot$0 = (value) => value.angle;
export const Shot$Shot$velocity = (value) => value.velocity;
export const Shot$Shot$1 = (value) => value.velocity;
export const Shot$Shot$distance = (value) => value.distance;
export const Shot$Shot$2 = (value) => value.distance;

const gravity = 9.81;

const release_height = 2.0;

const hoop_height = 3.05;

const pixels_per_meter = 45.0;

const floor_y = 500.0;

const court_left = 120.0;

export function default_shot() {
  return new Shot(52, 8.6, 6.0);
}

function radians(shot) {
  return (($int.to_float(shot.angle) * 3.14159265)) / 180.0;
}

function vx(shot) {
  return shot.velocity * cos(radians(shot));
}

function vy(shot) {
  return shot.velocity * sin(radians(shot));
}

export function flight_time(shot) {
  let v = vy(shot);
  return divideFloat(
    (v + sqrt((v * v) + ((2.0 * gravity) * release_height))),
    gravity
  );
}

export function max_height(shot) {
  let v = vy(shot);
  return release_height + (divideFloat((v * v), (2.0 * gravity)));
}

export function height_at_hoop(shot) {
  let t = divideFloat(shot.distance, vx(shot));
  return (release_height + (vy(shot) * t)) - (((0.5 * gravity) * t) * t);
}

export function made_shot(shot) {
  let error = height_at_hoop(shot) - hoop_height;
  let t = divideFloat(shot.distance, vx(shot));
  let descending = (vy(shot) - (gravity * t)) < 0.0;
  return ((error >= -0.12) && (error <= 0.12)) && descending;
}

function screen_point(x, y) {
  return new Point(
    court_left + (x * pixels_per_meter),
    floor_y - (y * pixels_per_meter),
  );
}

function trajectory_point(shot, t) {
  let x = vx(shot) * t;
  let y = (release_height + (vy(shot) * t)) - (((0.5 * gravity) * t) * t);
  return screen_point(x, y);
}

function trajectory_points(shot, index, total) {
  let $ = index > total;
  if ($) {
    return $List$Empty$const;
  } else {
    let t = divideFloat(
      (flight_time(shot) * $int.to_float(index)),
      $int.to_float(total)
    );
    return listPrepend(
      trajectory_point(shot, t),
      trajectory_points(shot, index + 1, total),
    );
  }
}

function line(x1, y1, x2, y2, color, thickness) {
  return new RenderPath(
    listPrepend(
      screen_point(x1, y1),
      listPrepend(screen_point(x2, y2), $List$Empty$const),
    ),
    thickness,
    color,
    0.0,
    0.1,
  );
}

export function drawing(shot) {
  let d = shot.distance;
  let court = listPrepend(
    line(0.0, 0.0, 16.0, 0.0, "#c99560", 3.0),
    listPrepend(
      line(d + 0.9, 0.0, d + 0.9, 3.8, "#aaaaaa", 2.0),
      listPrepend(
        line(d + 0.5, 2.9, d + 0.5, 3.8, "#ffffff", 3.0),
        listPrepend(
          line(d - 0.23, 3.05, d + 0.23, 3.05, "#ff7733", 3.0),
          listPrepend(
            line(d - 0.23, 3.05, d - 0.13, 2.65, "#ffffff", 1.0),
            listPrepend(
              line(d + 0.23, 3.05, d + 0.13, 2.65, "#ffffff", 1.0),
              listPrepend(
                line(d - 0.13, 2.65, d + 0.13, 2.65, "#ffffff", 1.0),
                listPrepend(
                  line(d - 0.23, 3.05, d + 0.13, 2.65, "#ffffff", 1.0),
                  listPrepend(
                    line(d + 0.23, 3.05, d - 0.13, 2.65, "#ffffff", 1.0),
                    listPrepend(
                      line(0.0, 0.0, 0.0, 2.0, "#89ddff", 2.0),
                      $List$Empty$const,
                    ),
                  ),
                ),
              ),
            ),
          ),
        ),
      ),
    ),
  );
  let _block;
  let $ = made_shot(shot);
  if ($) {
    _block = "#55dd88";
  } else {
    _block = "#ffaa33";
  }
  let color = _block;
  let trajectory = new RenderPath(
    trajectory_points(shot, 0, 100),
    2.0,
    color,
    0.1,
    (flight_time(shot) * 10.0) + 0.1,
  );
  return $list.append(court, listPrepend(trajectory, $List$Empty$const));
}
