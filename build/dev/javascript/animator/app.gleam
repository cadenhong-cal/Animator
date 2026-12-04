//// Animator -- an application for program-generated drawings.

import basketball
import builtins
import data
import drawing
import editor
import errors
import examples
import gleam/float
import gleam/int
import gleam/list
import gleam/result
import lustre
import lustre/attribute as attr
import lustre/effect.{type Effect}
import lustre/element.{type Element}
import lustre/element/html
import lustre/event
import parser
import render
import shape.{type Path}

/// Your app's public address, once you've deployed it in Problem 13, such as
/// "https://your-username.github.io/animator/".
pub const public_url = ""

/// Set to True if you would like your app's URL included in the course gallery.
pub const include_app_in_gallery = False

/// A link to your video from Problem 14, which anyone with the link can watch.
pub const video_url = ""

/// Set to True if you would like your video included in the course gallery.
pub const include_video_in_gallery = False

const default_code =
  "fn draw(shape_slider: Int) -> List(Path) {\n  [Path(Line(Point(0, 0), Point(100, 100)), 0, 10, 2)]\n}\n"

// ── Model ──────────────────────────────────────────────────────────────────────

pub type Model {
  Model(
    // The code in the editor.
    source: String,
    // Whether the code editor is shown.
    code_open: Bool,
    output: String,
    shape_slider: Int,
    speed: Float,
    drawings: List(#(String, String)),
    selected: String,
    basketball_mode: Bool,
    shot: basketball.Shot,
  )
}

pub type Msg {
  SetCode(String)

  // Layout controls
  ToggleCode
  SetShape(String)
  SetSpeed(String)
  SelectDrawing(String)

  ToggleBasketball
  SetAngle(String)
  SetVelocity(String)
  SetDistance(String)
  Shoot
}

// ── Init ───────────────────────────────────────────────────────────────────────

fn get_source(drawings: List(#(String, String)), name: String) -> String {
  case list.key_find(drawings, name) {
    Ok(source) -> source
    Error(_) -> default_code
  }
}

pub fn init(_flags: Nil) -> #(Model, Effect(Msg)) {
  let #(drawings, selected) = data.load_library(examples.all)
  let source = get_source(drawings, selected)
  #(
    Model(
      source: source,
      code_open: True,
      output: "",
      shape_slider: 10,
      speed: 1.0,
      drawings: drawings,
      selected: selected,
      basketball_mode: False,
      shot: basketball.default_shot(),
    ),
    // Effects that happen automatically at the start go here.
    effect.batch([
      editor.mount(source, SetCode),
      effect.from(fn(dispatch) { dispatch(SetCode(source)) }),
    ]),
  )
}

// Parse and evaluate a draw function at the given shape-slider value, returning
// the rendered paths on success, or a human-readable message on failure.
fn run_source(shape_slider: Int, source: String) -> Result(List(Path), String) {
  case parser.parse_program(source, builtins.global_frame()) {
    Error(msg) -> Error(msg)
    Ok(program) ->
      drawing.try_draw(shape_slider, program)
      // Convert Error(EvalError) to Error(String) with a useful error message.
      |> result.map_error(errors.error_message)
  }
}

// ── Update ─────────────────────────────────────────────────────────────────────

fn animate_shot(model: Model) -> #(Model, Effect(Msg)) {
  let paths = basketball.drawing(model.shot)

  #(
    model,
    effect.from(fn(_) {
      render.set_drawing(paths)
      render.set_speed(1.0)
      render.reset_clock()
    }),
  )
}

fn parse_number(text: String) -> Result(Float, Nil) {
  case float.parse(text) {
    Ok(value) -> Ok(value)
    Error(_) -> result.map(int.parse(text), int.to_float)
  }
}

pub fn update(model: Model, msg: Msg) -> #(Model, Effect(Msg)) {
  case msg {
    ToggleCode -> #(Model(..model, code_open: !model.code_open), effect.none())

    // After each keystroke in the editor, evaluate user code and report errors.
    SetCode(text) -> {
      let drawings =
        list.map(model.drawings, fn(drawing) {
          case drawing.0 == model.selected {
            True -> #(drawing.0, text)
            False -> drawing
          }
        })
      let model = Model(..model, drawings: drawings, source: text)

      data.save_library(drawings, model.selected)

      case run_source(model.shape_slider, text) {
        // Parsed and evaluated: show the result.
        Ok(paths) -> {
          let rendered_paths =
            list.map(paths, fn(path) { render.render_path(path, "#89ddff") })
          #(
            Model(..model, output: ""),
            effect.from(fn(_) {
              render.set_drawing(rendered_paths)
              render.set_speed(model.speed)
              render.reset_clock()
            }),
          )
        }

        // Broken (parse or evaluation): show the error.
        Error(msg) -> #(
          Model(..model, output: msg, source: text),
          effect.from(fn(_) { render.set_drawing([]) }),
        )
      }
    }
    SetShape(text) ->
      case int.parse(text) {
        Ok(value) ->
          update(Model(..model, shape_slider: value), SetCode(model.source))
        Error(_) -> #(model, effect.none())
      }
    SetSpeed(text) -> {
      let speed = case float.parse(text) {
        Ok(value) -> Ok(value)
        Error(_) -> result.map(int.parse(text), int.to_float)
      }
      case speed {
        Ok(value) -> #(
          Model(..model, speed: value),
          effect.from(fn(_) { render.set_speed(value) }),
        )
        Error(_) -> #(model, effect.none())
      }
    }
    SelectDrawing(name) ->
      case name {
        "__new__" -> {
          let new_name = data.prompt_drawing_name()

          case new_name {
            "" -> #(model, effect.none())
            _ ->
              case list.key_find(model.drawings, new_name) {
                Ok(_) -> update(model, SelectDrawing(new_name))
                Error(_) -> {
                  let drawings =
                    list.append(model.drawings, [#(new_name, default_code)])
                  update(
                    Model(..model, drawings: drawings),
                    SelectDrawing(new_name),
                  )
                }
              }
          }
        }
        _ -> {
          let source = get_source(model.drawings, name)
          let new_model = Model(..model, selected: name, source: source)
          let #(updated_model, draw_effect) = update(new_model, SetCode(source))
          #(
            updated_model,
            effect.batch([
              editor.mount(source, SetCode),
              draw_effect,
            ]),
          )
        }
      }
    ToggleBasketball ->
      case model.basketball_mode {
        True ->
          update(Model(..model, basketball_mode: False), SetCode(model.source))

        False -> animate_shot(Model(..model, basketball_mode: True))
      }

    SetAngle(text) ->
      case int.parse(text) {
        Ok(value) ->
          animate_shot(
            Model(..model, shot: basketball.Shot(..model.shot, angle: value)),
          )

        Error(_) -> #(model, effect.none())
      }

    SetVelocity(text) ->
      case parse_number(text) {
        Ok(value) ->
          animate_shot(
            Model(..model, shot: basketball.Shot(..model.shot, velocity: value)),
          )

        Error(_) -> #(model, effect.none())
      }

    SetDistance(text) ->
      case parse_number(text) {
        Ok(value) ->
          animate_shot(
            Model(..model, shot: basketball.Shot(..model.shot, distance: value)),
          )

        Error(_) -> #(model, effect.none())
      }

    Shoot -> animate_shot(model)
  }
}

// ── View ──────────────────────────────────────────────────────────────────
//
// Two side-by-side panes: the code editor on the left and its rendered output on
// the right. The code column can be hidden to expand the right pane.

pub fn view(model: Model) -> Element(Msg) {
  let app_class = case model.code_open && !model.basketball_mode {
    True -> "app"
    False -> "app code-hidden"
  }
  // The code column still exists even when hidden (CSS collapses it) so the
  // mounted CodeMirror editor keeps its state across show/hide.
  html.div([attr.class(app_class)], [
    html.div([attr.class("code-col")], [
      editor.view_panel(ToggleCode),
    ]),
    view_anim(model),
  ])
}

fn view_anim(model: Model) -> Element(Msg) {
  html.div([attr.class("canvas-area")], [
    html.canvas([
      attr.id("animation-canvas"),
      attr.class("canvas"),
    ]),

    html.button(
      [
        attr.class("mode-button"),
        event.on_click(ToggleBasketball),
      ],
      [
        html.text(case model.basketball_mode {
          True -> "Back to Animator"
          False -> "Basketball Mode"
        }),
      ],
    ),

    case model.basketball_mode {
      True -> view_basketball(model)

      False ->
        html.div([attr.class("normal-controls")], [
          view_reveal_code(model),
          view_library(model),
          view_controls(model),

          case model.output {
            "" -> element.none()
            msg -> html.pre([attr.class("error-message")], [html.text(msg)])
          },
        ])
    },
  ])
}

fn view_controls(model: Model) -> Element(Msg) {
  html.div([attr.class("control-panel")], [
    html.div([], [
      html.text("Shape: " <> int.to_string(model.shape_slider)),
      html.input([
        attr.type_("range"),
        attr.attribute("min", "0"),
        attr.attribute("max", "100"),
        attr.attribute("step", "1"),
        attr.value(int.to_string(model.shape_slider)),
        attr.attribute("data-test-id", "shape-slider"),
        event.on_input(SetShape),
      ]),
    ]),
    html.div([], [
      html.text("Speed: " <> float.to_string(model.speed)),
      html.input([
        attr.type_("range"),
        attr.attribute("min", "-3"),
        attr.attribute("max", "3"),
        attr.attribute("step", "0.1"),
        attr.value(float.to_string(model.speed)),
        attr.attribute("data-test-id", "speed-slider"),
        event.on_input(SetSpeed),
      ]),
    ]),
  ])
}

fn view_library(model: Model) -> Element(Msg) {
  let options =
    list.map(model.drawings, fn(drawing) {
      html.option(
        [
          attr.value(drawing.0),
          attr.selected(drawing.0 == model.selected),
        ],
        drawing.0,
      )
    })
  html.div([attr.class("drawing-library")], [
    html.text("Drawing: "),
    html.select(
      [
        attr.attribute("data-test-id", "drawing-select"),
        event.on_input(SelectDrawing),
      ],
      list.append(options, [
        html.option([attr.value("__new__")], "+ New Drawing"),
      ]),
    ),
  ])
}

fn view_basketball(model: Model) -> Element(Msg) {
  let shot = model.shot

  let outcome = case basketball.made_shot(shot) {
    True -> "MADE SHOT!"
    False -> "MISSED SHOT"
  }

  let outcome_class = case basketball.made_shot(shot) {
    True -> "shot-made"
    False -> "shot-missed"
  }

  html.div([attr.class("basketball-panel")], [
    html.h2([], [html.text("Basketball Shot Lab")]),

    html.div([attr.class(outcome_class)], [
      html.text(outcome),
    ]),

    // Angle slider
    html.div([attr.class("shot-control")], [
      html.text("Launch angle: " <> int.to_string(shot.angle) <> " degrees"),
      html.input([
        attr.type_("range"),
        attr.attribute("min", "25"),
        attr.attribute("max", "75"),
        attr.attribute("step", "1"),
        attr.value(int.to_string(shot.angle)),
        event.on_input(SetAngle),
      ]),
    ]),

    // Velocity slider
    html.div([attr.class("shot-control")], [
      html.text("Velocity: " <> float.to_string(shot.velocity) <> " m/s"),
      html.input([
        attr.type_("range"),
        attr.attribute("min", "5"),
        attr.attribute("max", "12"),
        attr.attribute("step", "0.1"),
        attr.value(float.to_string(shot.velocity)),
        event.on_input(SetVelocity),
      ]),
    ]),

    // Distance slider
    html.div([attr.class("shot-control")], [
      html.text("Distance: " <> float.to_string(shot.distance) <> " m"),
      html.input([
        attr.type_("range"),
        attr.attribute("min", "3"),
        attr.attribute("max", "8"),
        attr.attribute("step", "0.5"),
        attr.value(float.to_string(shot.distance)),
        event.on_input(SetDistance),
      ]),
    ]),

    html.div([attr.class("shot-stats")], [
      html.text(
        "Maximum height: "
        <> float.to_string(
          float.round(basketball.max_height(shot) *. 100.0)
          |> int.to_float
          |> fn(x) { x /. 100.0 },
        )
        <> " m",
      ),
    ]),

    html.div([attr.class("shot-stats")], [
      html.text(
        "Flight time: "
        <> float.to_string(
          float.round(basketball.flight_time(shot) *. 100.0)
          |> int.to_float
          |> fn(x) { x /. 100.0 },
        )
        <> " s",
      ),
    ]),

    html.button(
      [
        attr.class("shoot-button"),
        event.on_click(Shoot),
      ],
      [html.text("SHOOT")],
    ),
  ])
}

// The button that brings the code column back, overlaid on the top-left of the
// right pane. Nothing is rendered while the column is already showing (its own
// header holds the button that hides it).
fn view_reveal_code(model: Model) -> Element(Msg) {
  case model.code_open {
    True -> element.none()
    False ->
      html.button(
        [
          attr.class("icon-btn reveal-code"),
          attr.attribute("title", "Show code"),
          event.on_click(ToggleCode),
        ],
        [html.text("⟩")],
      )
  }
}

// ── Main ───────────────────────────────────────────────────────────────────────

pub fn main() -> Nil {
  let app = lustre.application(init, update, view)
  let assert Ok(_) = lustre.start(app, "#app", Nil)
  Nil
}
