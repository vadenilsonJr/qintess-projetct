export default function DependenteList({ dependentes, onEdit, onDelete }) {
  return (
    <table className="table table-hover">
      <thead className="table-light">
        <tr>
          <th>ID</th>
          <th>Nome</th>
          <th>Telefone</th>
          <th>Status</th>
          <th>Ações</th>
        </tr>
      </thead>
      <tbody>
        {dependentes.map((d) => (
          <tr key={d.id}>
            <td>{d.id}</td>
            <td>{d.name}</td>
            <td>{d.telefone}</td>
            <td>{d.status}</td>
            <td>
              <button
                className="btn btn-sm btn-warning me-1"
                onClick={() => onEdit(d)}
              >
                ✏️
              </button>
              <button
                className="btn btn-sm btn-danger"
                onClick={() => onDelete(d.id)}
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
