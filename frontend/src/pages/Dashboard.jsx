import { useEffect, useMemo, useState } from "react";
import toast from "react-hot-toast";
import {
  getFuncionarios,
  createFuncionario,
  updateFuncionario,
  deleteFuncionario,
} from "../api/funcionarioService";
import {
  getDependentes,
  createDependente,
  updateDependente,
  deleteDependente,
} from "../api/dependenteService";

export default function Dashboard() {
  const [funcionarios, setFuncionarios] = useState([]);
  const [dependentes, setDependentes] = useState([]);
  const [selected, setSelected] = useState(null);

  const [funcForm, setFuncForm] = useState({ name: "", email: "" });
  const [funcLoading, setFuncLoading] = useState(false);
  const [editingFuncId, setEditingFuncId] = useState(null);
  const [search, setSearch] = useState("");

  const [depForm, setDepForm] = useState({
    name: "",
    telefone: "",
    status: "ATIVO",
  });
  const [depLoading, setDepLoading] = useState(false);
  const [editingDepId, setEditingDepId] = useState(null);

  // ====== FUNCIONÁRIOS ======
  const fetchFuncionarios = async () => {
    try {
      const res = await getFuncionarios();
      setFuncionarios(res.data);
    } catch {
      toast.error("Erro ao carregar funcionários");
    }
  };

  useEffect(() => {
    fetchFuncionarios();
  }, []);

  const filteredFuncionarios = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) return funcionarios;
    return funcionarios.filter(
      (f) =>
        f.name?.toLowerCase().includes(q) ||
        f.email?.toLowerCase().includes(q) ||
        String(f.id).includes(q)
    );
  }, [funcionarios, search]);

  const selectFuncionario = async (f) => {
    setSelected(f);
    try {
      const res = await getDependentes();
      setDependentes(res.data.filter((d) => d.funcionario_id === f.id));
    } catch {
      toast.error("Erro ao carregar dependentes");
    }
  };

  const submitFuncionario = async (e) => {
    e.preventDefault();
    setFuncLoading(true);
    try {
      if (editingFuncId) {
        await updateFuncionario(editingFuncId, funcForm);
        toast.success("Funcionário atualizado!");
      } else {
        await createFuncionario(funcForm);
        toast.success("Funcionário criado!");
      }
      setFuncForm({ name: "", email: "" });
      setEditingFuncId(null);
      await fetchFuncionarios();
      if (selected) {
        const updated = (await getFuncionarios()).data.find(
          (x) => x.id === selected.id
        );
        if (updated) setSelected(updated);
      }
    } catch {
      toast.error("Erro ao salvar funcionário");
    } finally {
      setFuncLoading(false);
    }
  };

  const removeFuncionario = async (id) => {
    if (!window.confirm("Excluir este funcionário?")) return;
    try {
      await deleteFuncionario(id);
      toast.success("Funcionário excluído");
      await fetchFuncionarios();
      if (selected?.id === id) {
        setSelected(null);
        setDependentes([]);
      } else if (selected) {
        const res = await getDependentes();
        setDependentes(
          res.data.filter((d) => d.funcionario_id === selected.id)
        );
      }
    } catch {
      toast.error("Erro ao excluir funcionário");
    }
  };

  // ====== DEPENDENTES ======
  const submitDependente = async (e) => {
    e.preventDefault();
    if (!selected)
      return toast("Selecione um funcionário primeiro", { icon: "⚠️" });

    setDepLoading(true);
    try {
      const payload = { ...depForm, funcionario_id: selected.id };
      if (editingDepId) {
        await updateDependente(editingDepId, payload);
        toast.success("Dependente atualizado!");
      } else {
        await createDependente(payload);
        toast.success("Dependente criado!");
      }
      setDepForm({ name: "", telefone: "", status: "ATIVO" });
      setEditingDepId(null);
      const res = await getDependentes();
      setDependentes(res.data.filter((d) => d.funcionario_id === selected.id));
    } catch {
      toast.error("Erro ao salvar dependente");
    } finally {
      setDepLoading(false);
    }
  };

  const removeDependente = async (id) => {
    if (!window.confirm("Excluir este dependente?")) return;
    try {
      await deleteDependente(id);
      toast.success("Dependente excluído");
      const res = await getDependentes();
      setDependentes(res.data.filter((d) => d.funcionario_id === selected.id));
    } catch {
      toast.error("Erro ao excluir dependente");
    }
  };

  // ====== INTERFACE ======
  return (
    <div className="container pb-5 px-3">
      {/* Header */}
      <div className="d-flex flex-column flex-md-row align-items-md-center mb-3 gap-3">
        <h4 className="m-0 flex-grow-1 text-center text-md-start">
          Funcionários & Dependentes
        </h4>
        <input
          className="form-control"
          style={{ maxWidth: 400 }}
          placeholder="🔍 Buscar funcionário por nome, e-mail ou ID"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      <div className="row g-4">
        {/* Funcionários */}
        <div className="col-12 col-lg-6">
          <div className="card shadow-sm h-100">
            <div className="card-header d-flex flex-wrap justify-content-between align-items-center">
              <strong>Funcionários</strong>
              {selected && (
                <span className="badge bg-info">
                  Selecionado: #{selected.id}
                </span>
              )}
            </div>

            <div className="card-body">
              <form
                onSubmit={submitFuncionario}
                className="row g-2 mb-3 align-items-center"
              >
                <div className="col-12 col-sm-5">
                  <input
                    className="form-control"
                    placeholder="Nome"
                    value={funcForm.name}
                    onChange={(e) =>
                      setFuncForm({ ...funcForm, name: e.target.value })
                    }
                  />
                </div>
                <div className="col-12 col-sm-5">
                  <input
                    className="form-control"
                    placeholder="E-mail"
                    value={funcForm.email}
                    onChange={(e) =>
                      setFuncForm({ ...funcForm, email: e.target.value })
                    }
                  />
                </div>
                <div className="col-12 col-sm-2 d-grid">
                  <button
                    className="btn btn-primary"
                    disabled={funcLoading}
                    type="submit"
                  >
                    {editingFuncId ? "Salvar" : "Adicionar"}
                  </button>
                </div>
              </form>

              <div
                className="overflow-auto"
                style={{ maxHeight: "55vh", paddingRight: "6px" }}
              >
                {filteredFuncionarios.length === 0 ? (
                  <div className="alert alert-secondary">
                    Nenhum funcionário encontrado.
                  </div>
                ) : (
                  filteredFuncionarios.map((f) => (
                    <div className="card mb-2" key={f.id}>
                      <div className="card-body d-flex flex-wrap align-items-center justify-content-between gap-2">
                        <div>
                          <div className="fw-semibold">{f.name}</div>
                          <div className="text-muted small">{f.email}</div>
                        </div>
                        <div className="d-flex flex-wrap gap-2">
                          <button
                            className="btn btn-sm btn-outline-info"
                            onClick={() => selectFuncionario(f)}
                          >
                            Selecionar
                          </button>
                          <button
                            className="btn btn-sm btn-warning"
                            onClick={() => {
                              setEditingFuncId(f.id);
                              setFuncForm({
                                name: f.name,
                                email: f.email,
                              });
                            }}
                          >
                            ✏️
                          </button>
                          <button
                            className="btn btn-sm btn-danger"
                            onClick={() => removeFuncionario(f.id)}
                          >
                            🗑️
                          </button>
                        </div>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Dependentes */}
        <div className="col-12 col-lg-6">
          <div className="card shadow-sm h-100">
            <div className="card-header d-flex flex-wrap justify-content-between align-items-center">
              <strong>Dependentes</strong>
              {selected ? (
                <span className="badge bg-primary">
                  {selected.name} (#{selected.id})
                </span>
              ) : (
                <span className="text-muted small">
                  Selecione um funcionário
                </span>
              )}
            </div>

            <div className="card-body">
              <form
                onSubmit={submitDependente}
                className="row g-2 mb-3 align-items-center"
              >
                <div className="col-12 col-sm-4">
                  <input
                    className="form-control"
                    placeholder="Nome do Dependente"
                    value={depForm.name}
                    onChange={(e) =>
                      setDepForm({ ...depForm, name: e.target.value })
                    }
                    disabled={!selected}
                  />
                </div>
                <div className="col-12 col-sm-4">
                  <input
                    className="form-control"
                    placeholder="Telefone"
                    value={depForm.telefone}
                    onChange={(e) =>
                      setDepForm({ ...depForm, telefone: e.target.value })
                    }
                    disabled={!selected}
                  />
                </div>

                {/* SWITCH STATUS */}
                <div className="col-12 col-sm-2">
                  <div className="form-check form-switch text-nowrap">
                    <input
                      className="form-check-input"
                      type="checkbox"
                      id="statusSwitch"
                      checked={depForm.status === "ATIVO"}
                      onChange={(e) =>
                        setDepForm({
                          ...depForm,
                          status: e.target.checked ? "ATIVO" : "INATIVO",
                        })
                      }
                      disabled={!selected}
                    />
                    <label
                      className={`form-check-label ms-1 ${
                        depForm.status === "ATIVO"
                          ? "text-success fw-semibold"
                          : "text-secondary"
                      }`}
                      htmlFor="statusSwitch"
                    >
                      {depForm.status === "ATIVO" ? "Ativo" : "Inativo"}
                    </label>
                  </div>
                </div>

                <div className="col-12 col-sm-2 d-grid">
                  <button
                    className="btn btn-success"
                    disabled={!selected || depLoading}
                    type="submit"
                  >
                    {editingDepId ? "Salvar" : "Adicionar"}
                  </button>
                </div>
              </form>

              <div
                className="overflow-auto"
                style={{ maxHeight: "55vh", paddingRight: "6px" }}
              >
                {!selected ? (
                  <div className="alert alert-info">
                    Selecione um funcionário para ver os dependentes.
                  </div>
                ) : dependentes.length === 0 ? (
                  <div className="alert alert-secondary">
                    Nenhum dependente cadastrado.
                  </div>
                ) : (
                  dependentes.map((d) => (
                    <div className="card mb-2" key={d.id}>
                      <div className="card-body d-flex flex-wrap align-items-center justify-content-between gap-2">
                        <div>
                          <div className="fw-semibold">{d.name}</div>
                          <div className="text-muted small">
                            {d.telefone} •{" "}
                            <span
                              className={`badge ${
                                d.status === "ATIVO"
                                  ? "text-bg-success"
                                  : "text-bg-secondary"
                              }`}
                            >
                              {d.status}
                            </span>
                          </div>
                        </div>
                        <div className="d-flex flex-wrap gap-2">
                          <button
                            className="btn btn-sm btn-warning"
                            onClick={() => {
                              setEditingDepId(d.id);
                              setDepForm({
                                name: d.name,
                                telefone: d.telefone,
                                status: d.status,
                              });
                            }}
                          >
                            ✏️
                          </button>
                          <button
                            className="btn btn-sm btn-danger"
                            onClick={() => removeDependente(d.id)}
                          >
                            🗑️
                          </button>
                        </div>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
