import api from "../Route";

function Table({ user, handleUpdate, setTrigger }) {
  async function handleDelete(params) {
    try {
      const res = await api.delete(`/client/${params}`);
      console.log(params);
      console.log("delete", res.data);
      setTrigger((prev) => !prev);
    } catch (error) {
      console.log(error);
    }
  }

  return (
    <>
      <table>
        <thead>
          <tr>
            <th>fname</th>
            <th>mname</th>
            <th>lname</th>
            <th>action</th>
          </tr>
        </thead>
        <tbody>
          {user.map((users) => (
            <tr key={users.id}>
              <td>{users.name}</td>
              <td>{users.mname}</td>
              <td>{users.fname}</td>
              <td>
                <button onClick={() => handleDelete(users.id)}>Delete</button>
                <button onClick={() => handleUpdate(users)}>Update</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </>
  );
}

export default Table;
