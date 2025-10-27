export default function FuncionarioForm({ form, onChange, onSubmit, editing }) {
  return (
    <form onSubmit={onSubmit} className="mb-4 p-3 rounded bg-light shadow-sm">
      <input
        className="form-control mb-2"
        placeholder="Nome"
        value={form.name}
        onChange={(e) => onChange({ ...form, name: e.target.value })}
      />
      <input
        className="form-control mb-2"
        placeholder="E-mail"
        value={form.email}
        onChange={(e) => onChange({ ...form, email: e.target.value })}
      />
      <button className="btn btn-primary w-100">
        {editing ? "Atualizar" : "Adicionar"}
      </button>
    </form>
  );
}
