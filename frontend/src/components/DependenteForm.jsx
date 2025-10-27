export default function DependenteForm({ form, onChange, onSubmit, editing }) {
  return (
    <form onSubmit={onSubmit} className="mb-4 p-3 rounded bg-light shadow-sm">
      <input
        className="form-control mb-2"
        placeholder="Nome do Dependente"
        value={form.name}
        onChange={(e) => onChange({ ...form, name: e.target.value })}
      />
      <input
        className="form-control mb-2"
        placeholder="Telefone"
        value={form.telefone}
        onChange={(e) => onChange({ ...form, telefone: e.target.value })}
      />
      <select
        className="form-select mb-2"
        value={form.status}
        onChange={(e) => onChange({ ...form, status: e.target.value })}
      >
        <option value="ATIVO">ATIVO</option>
        <option value="INATIVO">INATIVO</option>
      </select>
      <button className="btn btn-success w-100">
        {editing ? "Atualizar" : "Adicionar"}
      </button>
    </form>
  );
}
