// Kode Python yang membungkus eksekusi: menangkap stdout/stdin/traceback.
export const harness = String.raw`
import io, json, sys, traceback

class _Out(io.StringIO):
    def write(self, s):
        if self.tell() > 50000:
            raise RuntimeError("Output terlalu panjang (batas 50000 karakter)")
        return super().write(s)

def _error():
    kind, value, tb = sys.exc_info()
    # Hanya tampilkan frame dari kode pengguna, bukan frame harness.
    frames = [f for f in traceback.extract_tb(tb) if f.filename == "main.py"]
    head = ["Traceback (most recent call last):\n"] + traceback.format_list(frames) if frames else []
    return "".join(head + traceback.format_exception_only(kind, value)).strip()

def _capture(action, stdin=""):
    old = sys.stdout, sys.stderr, sys.stdin
    buf = _Out()
    sys.stdout, sys.stderr, sys.stdin = buf, buf, io.StringIO(stdin)
    try:
        value, error = action(), None
    except BaseException:
        value, error = None, _error()
    finally:
        sys.stdout, sys.stderr, sys.stdin = old
    return value, error, buf.getvalue()

def run_code(code, stdin):
    def action():
        exec(compile(code, "main.py", "exec"), {"__name__": "__main__"})
    _, error, out = _capture(action, stdin)
    return json.dumps({"stdout": out, "error": error})

def run_tests(code, fn, cases_json):
    results = []
    for args in json.loads(cases_json):
        def action():
            scope = {"__name__": "__main__"}
            exec(compile(code, "main.py", "exec"), scope)
            if not callable(scope.get(fn)):
                raise NameError("Function " + fn + " tidak ditemukan")
            return json.loads(json.dumps(scope[fn](*args)))
        value, error, out = _capture(action)
        results.append({"ok": error is None, "value": value, "error": error, "stdout": out})
    return json.dumps(results)
`
