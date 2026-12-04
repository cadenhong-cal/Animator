//# sourceMappingURL=app.mjs.map
import * as $float from "../gleam_stdlib/gleam/float.mjs";
import * as $int from "../gleam_stdlib/gleam/int.mjs";
import * as $list from "../gleam_stdlib/gleam/list.mjs";
import * as $result from "../gleam_stdlib/gleam/result.mjs";
import * as $lustre from "../lustre/lustre.mjs";
import * as $attr from "../lustre/lustre/attribute.mjs";
import * as $effect from "../lustre/lustre/effect.mjs";
import * as $element from "../lustre/lustre/element.mjs";
import * as $html from "../lustre/lustre/element/html.mjs";
import * as $event from "../lustre/lustre/event.mjs";
import * as $basketball from "./basketball.mjs";
import * as $builtins from "./builtins.mjs";
import * as $data from "./data.mjs";
import * as $drawing from "./drawing.mjs";
import * as $editor from "./editor.mjs";
import * as $errors from "./errors.mjs";
import * as $examples from "./examples.mjs";
import {
  Ok,
  List$Empty$const as $List$Empty$const,
  prepend as listPrepend,
  CustomType as $CustomType,
  makeError,
} from "./gleam.mjs";
import * as $parser from "./parser.mjs";
import * as $render from "./render.mjs";
import * as $shape from "./shape.mjs";

const FILEPATH = "src\\app.gleam";

export class Model extends $CustomType {
  constructor(source, code_open, output, shape_slider, speed, drawings, selected, basketball_mode, shot) {
    super();
    this.source = source;
    this.code_open = code_open;
    this.output = output;
    this.shape_slider = shape_slider;
    this.speed = speed;
    this.drawings = drawings;
    this.selected = selected;
    this.basketball_mode = basketball_mode;
    this.shot = shot;
  }
}
export const Model$Model = (source, code_open, output, shape_slider, speed, drawings, selected, basketball_mode, shot) =>
  new Model(source,
  code_open,
  output,
  shape_slider,
  speed,
  drawings,
  selected,
  basketball_mode,
  shot);
export const Model$isModel = (value) => value instanceof Model;
export const Model$Model$source = (value) => value.source;
export const Model$Model$0 = (value) => value.source;
export const Model$Model$code_open = (value) => value.code_open;
export const Model$Model$1 = (value) => value.code_open;
export const Model$Model$output = (value) => value.output;
export const Model$Model$2 = (value) => value.output;
export const Model$Model$shape_slider = (value) => value.shape_slider;
export const Model$Model$3 = (value) => value.shape_slider;
export const Model$Model$speed = (value) => value.speed;
export const Model$Model$4 = (value) => value.speed;
export const Model$Model$drawings = (value) => value.drawings;
export const Model$Model$5 = (value) => value.drawings;
export const Model$Model$selected = (value) => value.selected;
export const Model$Model$6 = (value) => value.selected;
export const Model$Model$basketball_mode = (value) => value.basketball_mode;
export const Model$Model$7 = (value) => value.basketball_mode;
export const Model$Model$shot = (value) => value.shot;
export const Model$Model$8 = (value) => value.shot;

export class SetCode extends $CustomType {
  constructor($0) {
    super();
    this[0] = $0;
  }
}
export const Msg$SetCode = ($0) => new SetCode($0);
export const Msg$isSetCode = (value) => value instanceof SetCode;
export const Msg$SetCode$0 = (value) => value[0];

export class ToggleCode extends $CustomType {}
export const Msg$ToggleCode$const = new ToggleCode();
export const Msg$ToggleCode = () => Msg$ToggleCode$const;
export const Msg$isToggleCode = (value) => value instanceof ToggleCode;

export class SetShape extends $CustomType {
  constructor($0) {
    super();
    this[0] = $0;
  }
}
export const Msg$SetShape = ($0) => new SetShape($0);
export const Msg$isSetShape = (value) => value instanceof SetShape;
export const Msg$SetShape$0 = (value) => value[0];

export class SetSpeed extends $CustomType {
  constructor($0) {
    super();
    this[0] = $0;
  }
}
export const Msg$SetSpeed = ($0) => new SetSpeed($0);
export const Msg$isSetSpeed = (value) => value instanceof SetSpeed;
export const Msg$SetSpeed$0 = (value) => value[0];

export class SelectDrawing extends $CustomType {
  constructor($0) {
    super();
    this[0] = $0;
  }
}
export const Msg$SelectDrawing = ($0) => new SelectDrawing($0);
export const Msg$isSelectDrawing = (value) => value instanceof SelectDrawing;
export const Msg$SelectDrawing$0 = (value) => value[0];

export class ToggleBasketball extends $CustomType {}
export const Msg$ToggleBasketball$const = new ToggleBasketball();
export const Msg$ToggleBasketball = () => Msg$ToggleBasketball$const;
export const Msg$isToggleBasketball = (value) =>
  value instanceof ToggleBasketball;

export class SetAngle extends $CustomType {
  constructor($0) {
    super();
    this[0] = $0;
  }
}
export const Msg$SetAngle = ($0) => new SetAngle($0);
export const Msg$isSetAngle = (value) => value instanceof SetAngle;
export const Msg$SetAngle$0 = (value) => value[0];

export class SetVelocity extends $CustomType {
  constructor($0) {
    super();
    this[0] = $0;
  }
}
export const Msg$SetVelocity = ($0) => new SetVelocity($0);
export const Msg$isSetVelocity = (value) => value instanceof SetVelocity;
export const Msg$SetVelocity$0 = (value) => value[0];

export class SetDistance extends $CustomType {
  constructor($0) {
    super();
    this[0] = $0;
  }
}
export const Msg$SetDistance = ($0) => new SetDistance($0);
export const Msg$isSetDistance = (value) => value instanceof SetDistance;
export const Msg$SetDistance$0 = (value) => value[0];

export class Shoot extends $CustomType {}
export const Msg$Shoot$const = new Shoot();
export const Msg$Shoot = () => Msg$Shoot$const;
export const Msg$isShoot = (value) => value instanceof Shoot;

const default_code = "fn draw(shape_slider: Int) -> List(Path) {\n  [Path(Line(Point(0, 0), Point(100, 100)), 0, 10, 2)]\n}\n";

/**
 * Your app's public address, once you've deployed it in Problem 13, such as
 * "https://your-username.github.io/animator/".
 */
export const public_url = "";

/**
 * Set to True if you would like your app's URL included in the course gallery.
 */
export const include_app_in_gallery = false;

/**
 * A link to your video from Problem 14, which anyone with the link can watch.
 */
export const video_url = "";

/**
 * Set to True if you would like your video included in the course gallery.
 */
export const include_video_in_gallery = false;

function get_source(drawings, name) {
  let $ = $list.key_find(drawings, name);
  if ($ instanceof Ok) {
    let source = $[0];
    return source;
  } else {
    return default_code;
  }
}

export function init(_) {
  let $ = $data.load_library($examples.all);
  let drawings = $[0];
  let selected = $[1];
  let source = get_source(drawings, selected);
  return [
    new Model(
      source,
      true,
      "",
      10,
      1.0,
      drawings,
      selected,
      false,
      $basketball.default_shot(),
    ),
    $effect.batch(
      listPrepend(
        $editor.mount(source, (var0) => { return new SetCode(var0); }),
        listPrepend(
          $effect.from((dispatch) => { return dispatch(new SetCode(source)); }),
          $List$Empty$const,
        ),
      ),
    ),
  ];
}

function run_source(shape_slider, source) {
  let $ = $parser.parse_program(source, $builtins.global_frame());
  if ($ instanceof Ok) {
    let program = $[0];
    let _pipe = $drawing.try_draw(shape_slider, program);
    return $result.map_error(_pipe, $errors.error_message);
  } else {
    return $;
  }
}

function animate_shot(model) {
  let paths = $basketball.drawing(model.shot);
  return [
    model,
    $effect.from(
      (_) => {
        $render.set_drawing(paths);
        $render.set_speed(1.0);
        return $render.reset_clock();
      },
    ),
  ];
}

function parse_number(text) {
  let $ = $float.parse(text);
  if ($ instanceof Ok) {
    return $;
  } else {
    return $result.map($int.parse(text), $int.to_float);
  }
}

export function update(loop$model, loop$msg) {
  while (true) {
    let model = loop$model;
    let msg = loop$msg;
    if (msg instanceof SetCode) {
      let text = msg[0];
      let drawings = $list.map(
        model.drawings,
        (drawing) => {
          let $ = drawing[0] === model.selected;
          if ($) {
            return [drawing[0], text];
          } else {
            return drawing;
          }
        },
      );
      let model$1 = new Model(
        text,
        model.code_open,
        model.output,
        model.shape_slider,
        model.speed,
        drawings,
        model.selected,
        model.basketball_mode,
        model.shot,
      );
      $data.save_library(drawings, model$1.selected);
      let $ = run_source(model$1.shape_slider, text);
      if ($ instanceof Ok) {
        let paths = $[0];
        let rendered_paths = $list.map(
          paths,
          (path) => { return $render.render_path(path, "#89ddff"); },
        );
        return [
          new Model(
            model$1.source,
            model$1.code_open,
            "",
            model$1.shape_slider,
            model$1.speed,
            model$1.drawings,
            model$1.selected,
            model$1.basketball_mode,
            model$1.shot,
          ),
          $effect.from(
            (_) => {
              $render.set_drawing(rendered_paths);
              $render.set_speed(model$1.speed);
              return $render.reset_clock();
            },
          ),
        ];
      } else {
        let msg$1 = $[0];
        return [
          new Model(
            text,
            model$1.code_open,
            msg$1,
            model$1.shape_slider,
            model$1.speed,
            model$1.drawings,
            model$1.selected,
            model$1.basketball_mode,
            model$1.shot,
          ),
          $effect.from(
            (_) => { return $render.set_drawing($List$Empty$const); },
          ),
        ];
      }
    } else if (msg instanceof ToggleCode) {
      return [
        new Model(
          model.source,
          !model.code_open,
          model.output,
          model.shape_slider,
          model.speed,
          model.drawings,
          model.selected,
          model.basketball_mode,
          model.shot,
        ),
        $effect.none(),
      ];
    } else if (msg instanceof SetShape) {
      let text = msg[0];
      let $ = $int.parse(text);
      if ($ instanceof Ok) {
        let value = $[0];
        loop$model = new Model(
          model.source,
          model.code_open,
          model.output,
          value,
          model.speed,
          model.drawings,
          model.selected,
          model.basketball_mode,
          model.shot,
        );
        loop$msg = new SetCode(model.source);
      } else {
        return [model, $effect.none()];
      }
    } else if (msg instanceof SetSpeed) {
      let text = msg[0];
      let _block;
      let $ = $float.parse(text);
      if ($ instanceof Ok) {
        _block = $;
      } else {
        _block = $result.map($int.parse(text), $int.to_float);
      }
      let speed = _block;
      if (speed instanceof Ok) {
        let value = speed[0];
        return [
          new Model(
            model.source,
            model.code_open,
            model.output,
            model.shape_slider,
            value,
            model.drawings,
            model.selected,
            model.basketball_mode,
            model.shot,
          ),
          $effect.from((_) => { return $render.set_speed(value); }),
        ];
      } else {
        return [model, $effect.none()];
      }
    } else if (msg instanceof SelectDrawing) {
      let name = msg[0];
      if (name === "__new__") {
        let new_name = $data.prompt_drawing_name();
        if (new_name === "") {
          return [model, $effect.none()];
        } else {
          let $ = $list.key_find(model.drawings, new_name);
          if ($ instanceof Ok) {
            loop$model = model;
            loop$msg = new SelectDrawing(new_name);
          } else {
            let drawings = $list.append(
              model.drawings,
              listPrepend([new_name, default_code], $List$Empty$const),
            );
            loop$model = new Model(
              model.source,
              model.code_open,
              model.output,
              model.shape_slider,
              model.speed,
              drawings,
              model.selected,
              model.basketball_mode,
              model.shot,
            );
            loop$msg = new SelectDrawing(new_name);
          }
        }
      } else {
        let source = get_source(model.drawings, name);
        let new_model = new Model(
          source,
          model.code_open,
          model.output,
          model.shape_slider,
          model.speed,
          model.drawings,
          name,
          model.basketball_mode,
          model.shot,
        );
        let $ = update(new_model, new SetCode(source));
        let updated_model = $[0];
        let draw_effect = $[1];
        return [
          updated_model,
          $effect.batch(
            listPrepend(
              $editor.mount(source, (var0) => { return new SetCode(var0); }),
              listPrepend(draw_effect, $List$Empty$const),
            ),
          ),
        ];
      }
    } else if (msg instanceof ToggleBasketball) {
      let $ = model.basketball_mode;
      if ($) {
        loop$model = new Model(
          model.source,
          model.code_open,
          model.output,
          model.shape_slider,
          model.speed,
          model.drawings,
          model.selected,
          false,
          model.shot,
        );
        loop$msg = new SetCode(model.source);
      } else {
        return animate_shot(
          new Model(
            model.source,
            model.code_open,
            model.output,
            model.shape_slider,
            model.speed,
            model.drawings,
            model.selected,
            true,
            model.shot,
          ),
        );
      }
    } else if (msg instanceof SetAngle) {
      let text = msg[0];
      let $ = $int.parse(text);
      if ($ instanceof Ok) {
        let value = $[0];
        return animate_shot(
          new Model(
            model.source,
            model.code_open,
            model.output,
            model.shape_slider,
            model.speed,
            model.drawings,
            model.selected,
            model.basketball_mode,
            (() => {
              let _record = model.shot;
              return new $basketball.Shot(
                value,
                _record.velocity,
                _record.distance,
              );
            })(),
          ),
        );
      } else {
        return [model, $effect.none()];
      }
    } else if (msg instanceof SetVelocity) {
      let text = msg[0];
      let $ = parse_number(text);
      if ($ instanceof Ok) {
        let value = $[0];
        return animate_shot(
          new Model(
            model.source,
            model.code_open,
            model.output,
            model.shape_slider,
            model.speed,
            model.drawings,
            model.selected,
            model.basketball_mode,
            (() => {
              let _record = model.shot;
              return new $basketball.Shot(
                _record.angle,
                value,
                _record.distance,
              );
            })(),
          ),
        );
      } else {
        return [model, $effect.none()];
      }
    } else if (msg instanceof SetDistance) {
      let text = msg[0];
      let $ = parse_number(text);
      if ($ instanceof Ok) {
        let value = $[0];
        return animate_shot(
          new Model(
            model.source,
            model.code_open,
            model.output,
            model.shape_slider,
            model.speed,
            model.drawings,
            model.selected,
            model.basketball_mode,
            (() => {
              let _record = model.shot;
              return new $basketball.Shot(
                _record.angle,
                _record.velocity,
                value,
              );
            })(),
          ),
        );
      } else {
        return [model, $effect.none()];
      }
    } else {
      return animate_shot(model);
    }
  }
}

function view_controls(model) {
  return $html.div(
    listPrepend($attr.class$("control-panel"), $List$Empty$const),
    listPrepend(
      $html.div(
        $List$Empty$const,
        listPrepend(
          $html.text("Shape: " + $int.to_string(model.shape_slider)),
          listPrepend(
            $html.input(
              listPrepend(
                $attr.type_("range"),
                listPrepend(
                  $attr.attribute("min", "0"),
                  listPrepend(
                    $attr.attribute("max", "100"),
                    listPrepend(
                      $attr.attribute("step", "1"),
                      listPrepend(
                        $attr.value($int.to_string(model.shape_slider)),
                        listPrepend(
                          $attr.attribute("data-test-id", "shape-slider"),
                          listPrepend(
                            $event.on_input(
                              (var0) => { return new SetShape(var0); },
                            ),
                            $List$Empty$const,
                          ),
                        ),
                      ),
                    ),
                  ),
                ),
              ),
            ),
            $List$Empty$const,
          ),
        ),
      ),
      listPrepend(
        $html.div(
          $List$Empty$const,
          listPrepend(
            $html.text("Speed: " + $float.to_string(model.speed)),
            listPrepend(
              $html.input(
                listPrepend(
                  $attr.type_("range"),
                  listPrepend(
                    $attr.attribute("min", "-3"),
                    listPrepend(
                      $attr.attribute("max", "3"),
                      listPrepend(
                        $attr.attribute("step", "0.1"),
                        listPrepend(
                          $attr.value($float.to_string(model.speed)),
                          listPrepend(
                            $attr.attribute("data-test-id", "speed-slider"),
                            listPrepend(
                              $event.on_input(
                                (var0) => { return new SetSpeed(var0); },
                              ),
                              $List$Empty$const,
                            ),
                          ),
                        ),
                      ),
                    ),
                  ),
                ),
              ),
              $List$Empty$const,
            ),
          ),
        ),
        $List$Empty$const,
      ),
    ),
  );
}

function view_library(model) {
  let options = $list.map(
    model.drawings,
    (drawing) => {
      return $html.option(
        listPrepend(
          $attr.value(drawing[0]),
          listPrepend(
            $attr.selected(drawing[0] === model.selected),
            $List$Empty$const,
          ),
        ),
        drawing[0],
      );
    },
  );
  return $html.div(
    listPrepend($attr.class$("drawing-library"), $List$Empty$const),
    listPrepend(
      $html.text("Drawing: "),
      listPrepend(
        $html.select(
          listPrepend(
            $attr.attribute("data-test-id", "drawing-select"),
            listPrepend(
              $event.on_input((var0) => { return new SelectDrawing(var0); }),
              $List$Empty$const,
            ),
          ),
          $list.append(
            options,
            listPrepend(
              $html.option(
                listPrepend($attr.value("__new__"), $List$Empty$const),
                "+ New Drawing",
              ),
              $List$Empty$const,
            ),
          ),
        ),
        $List$Empty$const,
      ),
    ),
  );
}

function view_reveal_code(model) {
  let $ = model.code_open;
  if ($) {
    return $element.none();
  } else {
    return $html.button(
      listPrepend(
        $attr.class$("icon-btn reveal-code"),
        listPrepend(
          $attr.attribute("title", "Show code"),
          listPrepend($event.on_click(Msg$ToggleCode$const), $List$Empty$const),
        ),
      ),
      listPrepend($html.text("⟩"), $List$Empty$const),
    );
  }
}

function view_basketball(model) {
  let shot = model.shot;
  let _block;
  let $ = $basketball.made_shot(shot);
  if ($) {
    _block = "MADE SHOT!";
  } else {
    _block = "MISSED SHOT";
  }
  let outcome = _block;
  let _block$1;
  let $1 = $basketball.made_shot(shot);
  if ($1) {
    _block$1 = "shot-made";
  } else {
    _block$1 = "shot-missed";
  }
  let outcome_class = _block$1;
  return $html.div(
    listPrepend($attr.class$("basketball-panel"), $List$Empty$const),
    listPrepend(
      $html.h2(
        $List$Empty$const,
        listPrepend($html.text("Basketball Shot Lab"), $List$Empty$const),
      ),
      listPrepend(
        $html.div(
          listPrepend($attr.class$(outcome_class), $List$Empty$const),
          listPrepend($html.text(outcome), $List$Empty$const),
        ),
        listPrepend(
          $html.div(
            listPrepend($attr.class$("shot-control"), $List$Empty$const),
            listPrepend(
              $html.text(
                ("Launch angle: " + $int.to_string(shot.angle)) + " degrees",
              ),
              listPrepend(
                $html.input(
                  listPrepend(
                    $attr.type_("range"),
                    listPrepend(
                      $attr.attribute("min", "25"),
                      listPrepend(
                        $attr.attribute("max", "75"),
                        listPrepend(
                          $attr.attribute("step", "1"),
                          listPrepend(
                            $attr.value($int.to_string(shot.angle)),
                            listPrepend(
                              $event.on_input(
                                (var0) => { return new SetAngle(var0); },
                              ),
                              $List$Empty$const,
                            ),
                          ),
                        ),
                      ),
                    ),
                  ),
                ),
                $List$Empty$const,
              ),
            ),
          ),
          listPrepend(
            $html.div(
              listPrepend($attr.class$("shot-control"), $List$Empty$const),
              listPrepend(
                $html.text(
                  ("Velocity: " + $float.to_string(shot.velocity)) + " m/s",
                ),
                listPrepend(
                  $html.input(
                    listPrepend(
                      $attr.type_("range"),
                      listPrepend(
                        $attr.attribute("min", "5"),
                        listPrepend(
                          $attr.attribute("max", "12"),
                          listPrepend(
                            $attr.attribute("step", "0.1"),
                            listPrepend(
                              $attr.value($float.to_string(shot.velocity)),
                              listPrepend(
                                $event.on_input(
                                  (var0) => { return new SetVelocity(var0); },
                                ),
                                $List$Empty$const,
                              ),
                            ),
                          ),
                        ),
                      ),
                    ),
                  ),
                  $List$Empty$const,
                ),
              ),
            ),
            listPrepend(
              $html.div(
                listPrepend($attr.class$("shot-control"), $List$Empty$const),
                listPrepend(
                  $html.text(
                    ("Distance: " + $float.to_string(shot.distance)) + " m",
                  ),
                  listPrepend(
                    $html.input(
                      listPrepend(
                        $attr.type_("range"),
                        listPrepend(
                          $attr.attribute("min", "3"),
                          listPrepend(
                            $attr.attribute("max", "8"),
                            listPrepend(
                              $attr.attribute("step", "0.5"),
                              listPrepend(
                                $attr.value($float.to_string(shot.distance)),
                                listPrepend(
                                  $event.on_input(
                                    (var0) => { return new SetDistance(var0); },
                                  ),
                                  $List$Empty$const,
                                ),
                              ),
                            ),
                          ),
                        ),
                      ),
                    ),
                    $List$Empty$const,
                  ),
                ),
              ),
              listPrepend(
                $html.div(
                  listPrepend($attr.class$("shot-stats"), $List$Empty$const),
                  listPrepend(
                    $html.text(
                      ("Maximum height: " + $float.to_string(
                        (() => {
                          let _pipe = $float.round(
                            $basketball.max_height(shot) * 100.0,
                          );
                          let _pipe$1 = $int.to_float(_pipe);
                          return ((x) => { return x / 100.0; })(_pipe$1);
                        })(),
                      )) + " m",
                    ),
                    $List$Empty$const,
                  ),
                ),
                listPrepend(
                  $html.div(
                    listPrepend($attr.class$("shot-stats"), $List$Empty$const),
                    listPrepend(
                      $html.text(
                        ("Flight time: " + $float.to_string(
                          (() => {
                            let _pipe = $float.round(
                              $basketball.flight_time(shot) * 100.0,
                            );
                            let _pipe$1 = $int.to_float(_pipe);
                            return ((x) => { return x / 100.0; })(_pipe$1);
                          })(),
                        )) + " s",
                      ),
                      $List$Empty$const,
                    ),
                  ),
                  listPrepend(
                    $html.button(
                      listPrepend(
                        $attr.class$("shoot-button"),
                        listPrepend(
                          $event.on_click(Msg$Shoot$const),
                          $List$Empty$const,
                        ),
                      ),
                      listPrepend($html.text("SHOOT"), $List$Empty$const),
                    ),
                    $List$Empty$const,
                  ),
                ),
              ),
            ),
          ),
        ),
      ),
    ),
  );
}

function view_anim(model) {
  return $html.div(
    listPrepend($attr.class$("canvas-area"), $List$Empty$const),
    listPrepend(
      $html.canvas(
        listPrepend(
          $attr.id("animation-canvas"),
          listPrepend($attr.class$("canvas"), $List$Empty$const),
        ),
      ),
      listPrepend(
        $html.button(
          listPrepend(
            $attr.class$("mode-button"),
            listPrepend(
              $event.on_click(Msg$ToggleBasketball$const),
              $List$Empty$const,
            ),
          ),
          listPrepend(
            $html.text(
              (() => {
                let $ = model.basketball_mode;
                if ($) {
                  return "Back to Animator";
                } else {
                  return "Basketball Mode";
                }
              })(),
            ),
            $List$Empty$const,
          ),
        ),
        listPrepend(
          (() => {
            let $ = model.basketball_mode;
            if ($) {
              return view_basketball(model);
            } else {
              return $html.div(
                listPrepend($attr.class$("normal-controls"), $List$Empty$const),
                listPrepend(
                  view_reveal_code(model),
                  listPrepend(
                    view_library(model),
                    listPrepend(
                      view_controls(model),
                      listPrepend(
                        (() => {
                          let $1 = model.output;
                          if ($1 === "") {
                            return $element.none();
                          } else {
                            let msg = $1;
                            return $html.pre(
                              listPrepend(
                                $attr.class$("error-message"),
                                $List$Empty$const,
                              ),
                              listPrepend($html.text(msg), $List$Empty$const),
                            );
                          }
                        })(),
                        $List$Empty$const,
                      ),
                    ),
                  ),
                ),
              );
            }
          })(),
          $List$Empty$const,
        ),
      ),
    ),
  );
}

export function view(model) {
  let _block;
  let $ = model.code_open && !model.basketball_mode;
  if ($) {
    _block = "app";
  } else {
    _block = "app code-hidden";
  }
  let app_class = _block;
  return $html.div(
    listPrepend($attr.class$(app_class), $List$Empty$const),
    listPrepend(
      $html.div(
        listPrepend($attr.class$("code-col"), $List$Empty$const),
        listPrepend($editor.view_panel(Msg$ToggleCode$const), $List$Empty$const),
      ),
      listPrepend(view_anim(model), $List$Empty$const),
    ),
  );
}

export function main() {
  let app = $lustre.application(init, update, view);
  let $ = $lustre.start(app, "#app", undefined);
  if (!($ instanceof Ok)) {
    throw makeError(
      "let_assert",
      FILEPATH,
      "app",
      501,
      "main",
      "Pattern match failed, no pattern matched the value.",
      {
        value: $,
        start: 14444,
        end: 14493,
        pattern_start: 14455,
        pattern_end: 14460
      }
    )
  }
  return undefined;
}
