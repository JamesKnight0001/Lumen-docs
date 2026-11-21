// Minimal Lumen highlighter -> HTML spans. Keyword set mirrors the real lexer.
const KW = new Set([
  "let", "mut", "const", "fn", "if", "elif", "else", "for", "in", "while", "return",
  "match", "case", "struct", "enum", "impl", "import", "from", "as", "extern", "and",
  "or", "not", "true", "false", "nil", "break", "continue", "try", "catch",
  "raise", "self", "volatile", "unsafe", "export",
]);
const TYPES = new Set([
  "i8", "i16", "i32", "i64", "u8", "u16", "u32", "u64", "usize", "isize",
  "f32", "f64", "int", "float", "str", "bool", "list", "map", "ptr", "void",
  "cstr", "raw", "c_int", "c_void", "c_char",
]);

function esc(s: string): string {
  return s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

// Returns HTML with <span class="tok-*"> wrappers. Single-pass scanner so
// strings/comments are never mis-tokenized by the keyword pass.
export function highlightLumen(code: string): string {
  let out = "";
  let i = 0;
  const n = code.length;
  while (i < n) {
    const c = code[i];

    // line comment
    if (c === "#") {
      let j = i;
      while (j < n && code[j] !== "\n") j++;
      out += `<span class="tok-com">${esc(code.slice(i, j))}</span>`;
      i = j;
      continue;
    }
    // string (plain or f-string), no multiline
    if (c === '"' || (c === "f" && code[i + 1] === '"')) {
      let j = c === "f" ? i + 2 : i + 1;
      while (j < n && code[j] !== '"') {
        if (code[j] === "\\") j++;
        j++;
      }
      j++;
      out += `<span class="tok-str">${esc(code.slice(i, j))}</span>`;
      i = j;
      continue;
    }
    // number
    if (/[0-9]/.test(c)) {
      let j = i;
      while (j < n && /[0-9._eE]/.test(code[j])) j++;
      out += `<span class="tok-num">${esc(code.slice(i, j))}</span>`;
      i = j;
      continue;
    }
    // identifier / keyword
    if (/[A-Za-z_]/.test(c)) {
      let j = i;
      while (j < n && /[A-Za-z0-9_]/.test(code[j])) j++;
      const word = code.slice(i, j);
      const called = code[j] === "(";
      let cls = "";
      if (KW.has(word)) cls = "tok-kw";
      else if (TYPES.has(word)) cls = "tok-type";
      else if (called) cls = "tok-fn";
      out += cls ? `<span class="${cls}">${esc(word)}</span>` : esc(word);
      i = j;
      continue;
    }
    // operators
    if (/[+\-*/%=<>!&|^.:]/.test(c)) {
      let j = i;
      while (j < n && /[+\-*/%=<>!&|^.:]/.test(code[j])) j++;
      out += `<span class="tok-op">${esc(code.slice(i, j))}</span>`;
      i = j;
      continue;
    }
    out += esc(c);
    i++;
  }
  return out;
}
