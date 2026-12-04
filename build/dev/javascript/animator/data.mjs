//# sourceMappingURL=data.mjs.map
import * as $list from "../gleam_stdlib/gleam/list.mjs";
import * as $result from "../gleam_stdlib/gleam/result.mjs";
import * as $string from "../gleam_stdlib/gleam/string.mjs";
import {
  storageGet as storage_get,
  storageSet as storage_set,
  promptDrawingName as prompt_drawing_name,
} from "./data_ffi.mjs";
import { Empty as $Empty, List$Empty$const as $List$Empty$const } from "./gleam.mjs";

export { prompt_drawing_name, storage_get, storage_set };

export function save_library(drawings, selected) {
  let names = $list.map(drawings, (drawing) => { return drawing[0]; });
  storage_set("animator-names", $string.join(names, "\n"));
  storage_set("animator-selected", selected);
  $list.each(
    drawings,
    (drawing) => {
      return storage_set("animator-drawing-" + drawing[0], drawing[1]);
    },
  );
  return undefined;
}

export function load_library(defaults) {
  let names = $result.unwrap(storage_get("animator-names"), "");
  if (names === "") {
    if (defaults instanceof $Empty) {
      return [$List$Empty$const, ""];
    } else {
      let name = defaults.head[0];
      return [defaults, name];
    }
  } else {
    let _block;
    let _pipe = $string.split(names, "\n");
    _block = $list.map(
      _pipe,
      (name) => {
        return [
          name,
          $result.unwrap(storage_get("animator-drawing-" + name), ""),
        ];
      },
    );
    let drawings = _block;
    let selected = $result.unwrap(storage_get("animator-selected"), "");
    return [drawings, selected];
  }
}
