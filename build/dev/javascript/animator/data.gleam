//// The library of saved drawings. A drawing is a name and the source of its draw
//// function.

import gleam/list
import gleam/result
import gleam/string

// ── localStorage (data_ffi.mjs) ───────────────────────────────────────────────

/// The string stored in localStorage under key, or an Error if there isn't one.
@external(javascript, "./data_ffi.mjs", "storageGet")
pub fn storage_get(key: String) -> Result(String, Nil)

/// Store value in localStorage under key, replacing anything already there. If that
/// isn't possible, this logs the reason to the browser console.
@external(javascript, "./data_ffi.mjs", "storageSet")
pub fn storage_set(key: String, value: String) -> Nil

// ── The new-drawing prompt (data_ffi.mjs) ─────────────────────────────────────

/// Prompt the user to name a new drawing; "" (empty string) means they
/// cancelled or left it blank.
@external(javascript, "./data_ffi.mjs", "promptDrawingName")
pub fn prompt_drawing_name() -> String

pub fn save_library(
  drawings: List(#(String, String)),
  selected: String,
) -> Nil {
  let names = list.map(drawings, fn(drawing) { drawing.0 })
  storage_set("animator-names", string.join(names, "\n"))
  storage_set("animator-selected", selected)
  list.each(drawings, fn(drawing) {
    storage_set("animator-drawing-" <> drawing.0, drawing.1)
  })
  Nil
}

pub fn load_library(
  defaults: List(#(String, String)),
) -> #(List(#(String, String)), String) {
  let names = result.unwrap(storage_get("animator-names"), "")
  case names {
    "" ->
      case defaults {
        [#(name, _), ..] -> #(defaults, name)
        [] -> #([], "")
      }
    _ -> {
      let drawings =
        string.split(names, "\n")
        |> list.map(fn(name) {
          #(name, result.unwrap(storage_get("animator-drawing-" <> name), ""))
        })
      let selected = result.unwrap(storage_get("animator-selected"), "")
      #(drawings, selected)
    }
  }
}
