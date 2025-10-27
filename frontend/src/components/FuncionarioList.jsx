export default function FuncionarioList({
  funcionarios,
  selected,
  onSelect,
  onEdit,
  onDelete,
}) {
  return (
    <table className="table table-hover">
      <thead className="table-light">
        <tr>
          <th>ID</th>
          <th>Nome</th>
          <th>Email</th>
          <th>Ações</th>
        </tr>
      </thead>
      <tbody>
        {funcionarios.map((f) => (
          <tr
            key={f.id}
            className={selected?.id === f.id ? "table-primary" : ""}
            onClick={() => onSelect(f)}
            style={{ cursor: "pointer" }}
          >
            <td>{f.id}</td>
            <td>{f.name}</td>
            <td>{f.email}</td>
            <td>
              <button
                className="btn btn-sm btn-warning me-1"
                onClick={(e) => {
                  e.stopPropagation();
                  onEdit(f);
                }}
              >
                ✏️
              </button>
              <button
                className="btn btn-sm btn-danger"
                onClick={(e) => {
                  e.stopPropagation();
                  onDelete(f.id);
                }}
              >
                🗑️
              </button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
