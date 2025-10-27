import { useMemo, useRef, useState } from "react";
import api from "../api/api";
import ReactJson from "react-json-view";
import toast from "react-hot-toast";

const METHOD_COLORS = {
  GET: "primary",
  POST: "success",
  PUT: "warning",
  DELETE: "danger",
};

export default function ApiTester() {
  const [method, setMethod] = useState("GET");
  const [endpoint, setEndpoint] = useState("/funcionarios");
  const [body, setBody] = useState(
    '{\n  "name": "Exemplo",\n  "email": "teste@dominio.com"\n}'
  );
  const [response, setResponse] = useState(null);
  const [meta, setMeta] = useState(null); // { status, timeMs }
  const [loading, setLoading] = useState(false);

  const [history, setHistory] = useState([]); // [{method, endpoint, status, timeMs, at}]
  const bodyRef = useRef();

  const showBody = method === "POST" || method === "PUT";

  const run = async () => {
    setLoading(true);
    const started = performance.now();
    try {
      const data = showBody ? JSON.parse(body || "{}") : undefined;
      const res = await api.request({ method, url: endpoint, data });
      const ended = performance.now();
      const timeMs = Math.round(ended - started);

      setResponse(res.data);
      setMeta({ status: res.status, timeMs });

      setHistory((h) => [
        {
          method,
          endpoint,
          status: res.status,
          timeMs,
          at: new Date().toISOString(),
        },
        ...h.slice(0, 19),
      ]);

      toast.success(`${method} ${endpoint} → ${res.status} (${timeMs}ms)`);
    } catch (err) {
      const ended = performance.now();
      const timeMs = Math.round(ended - started);

      const status = err.response?.status ?? 0;
      const data = err.response?.data ?? {
        error: err.message || "Erro desconhecido",
      };

      setResponse(data);
      setMeta({ status, timeMs });

      setHistory((h) => [
        { method, endpoint, status, timeMs, at: new Date().toISOString() },
        ...h.slice(0, 19),
      ]);

      toast.error(`${method} ${endpoint} → ${status || "erro"} (${timeMs}ms)`);
    } finally {
      setLoading(false);
    }
  };

  const statusPill = useMemo(() => {
    if (!meta?.status && meta?.status !== 0) return null;
    const ok = meta.status >= 200 && meta.status < 300;
    return (
      <span className={`badge text-bg-${ok ? "success" : "danger"} ms-2`}>
        {meta.status} • {meta.timeMs}ms
      </span>
    );
  }, [meta]);

  return (
    <div className="container pb-4">
      <div className="row g-4">
        {/* Painel de Execução */}
        <div className="col-12 col-lg-8">
          <div className="card shadow-sm">
            <div className="card-header d-flex align-items-center gap-2">
              <strong>Teste de API</strong>
              {statusPill}
            </div>
            <div className="card-body">
              <div className="d-flex flex-wrap gap-2 mb-3">
                <select
                  className="form-select w-auto"
                  value={method}
                  onChange={(e) => setMethod(e.target.value)}
                >
                  <option>GET</option>
                  <option>POST</option>
                  <option>PUT</option>
                  <option>DELETE</option>
                </select>

                <input
                  className="form-control"
                  placeholder="/endpoint"
                  value={endpoint}
                  onChange={(e) => setEndpoint(e.target.value)}
                />

                <button
                  className={`btn btn-${METHOD_COLORS[method]} px-4`}
                  onClick={run}
                  disabled={loading}
                >
                  {loading ? "Executando..." : "Enviar"}
                </button>
              </div>

              {showBody && (
                <>
                  <label className="form-label text-muted">Body (JSON)</label>
                  <textarea
                    ref={bodyRef}
                    className="form-control"
                    rows={8}
                    value={body}
                    onChange={(e) => setBody(e.target.value)}
                  />
                  <div className="text-end mt-2">
                    <button
                      className="btn btn-sm btn-outline-secondary"
                      onClick={() =>
                        setBody(
                          JSON.stringify(
                            { name: "Exemplo", email: "teste@dominio.com" },
                            null,
                            2
                          )
                        )
                      }
                    >
                      Exemplo (Funcionario)
                    </button>
                    <button
                      className="btn btn-sm btn-outline-secondary ms-2"
                      onClick={() =>
                        setBody(
                          JSON.stringify(
                            {
                              name: "Dependente X",
                              telefone: "819999999",
                              status: "ATIVO",
                              funcionario_id: 1,
                            },
                            null,
                            2
                          )
                        )
                      }
                    >
                      Exemplo (Dependente)
                    </button>
                  </div>
                </>
              )}

              <hr className="my-4" />

              <div>
                <div className="d-flex align-items-center gap-2 mb-2">
                  <h6 className="m-0">Resposta</h6>
                  {statusPill}
                </div>
                <div className="p-3 bg-dark text-light rounded">
                  {response ? (
                    <ReactJson
                      src={response}
                      theme="monokai"
                      collapsed={false}
                      displayDataTypes={false}
                    />
                  ) : (
                    <div className="text-muted">
                      Nenhuma requisição enviada ainda.
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Histórico */}
        <div className="col-12 col-lg-4">
          <div className="card shadow-sm">
            <div className="card-header d-flex justify-content-between align-items-center">
              <strong>Histórico</strong>
              <button
                className="btn btn-sm btn-outline-secondary"
                onClick={() => setHistory([])}
              >
                Limpar
              </button>
            </div>
            <div className="card-body">
              {history.length === 0 && (
                <div className="text-muted">Sem requisições.</div>
              )}
              <div className="list-group">
                {history.map((h, idx) => (
                  <div
                    key={idx}
                    className="list-group-item list-group-item-action d-flex justify-content-between align-items-center"
                  >
                    <div className="me-3">
                      <span
                        className={`badge text-bg-${
                          METHOD_COLORS[h.method]
                        } me-2`}
                      >
                        {h.method}
                      </span>
                      <code>{h.endpoint}</code>
                      <div className="small text-muted">
                        {new Date(h.at).toLocaleString()} • {h.timeMs}ms
                      </div>
                    </div>
                    <span
                      className={`badge ${
                        h.status >= 200 && h.status < 300
                          ? "text-bg-success"
                          : "text-bg-danger"
                      }`}
                    >
                      {h.status || "erro"}
                    </span>
                  </div>
                ))}
              </div>
              {history.length > 0 && (
                <div className="small text-muted mt-2">
                  Mantendo as 20 últimas entradas.
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
