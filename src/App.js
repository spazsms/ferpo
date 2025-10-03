import { use, useEffect, useState } from "react";
import Table from "./Table";
import api from "./Route";
import Form from "./Form";

function App() {
  const [user, setUser] = useState([]);
  const [trigger, setTrigger] = useState(false);
  const [updates, setUpdates] = useState([]);
  const [open, setOpen] = useState(true);

  useEffect(() => {
    async function fetchData() {
      try {
        const res = await api.get("/client");
        console.log(res.data);
        setUser(res.data);
      } catch (error) {
        console.log(error);
      }
    }
    fetchData();
  }, [trigger]);

  function handleAdd() {
    setOpen((prev) => !prev);
  }

  function handleUpdate(param) {
    setOpen(false);
    setUpdates(param);
  }

  return (
    <>
      <div>
        <button onClick={handleAdd}>Add User</button>
      </div>
      <div hidden={open}>
        <Form
          setOpen={setOpen}
          updates={updates}
          setUpdates={setUpdates}
          setUser={setUser}
          setTrigger={setTrigger}
        />
      </div>
      <div>
        <Table
          user={user}
          handleUpdate={handleUpdate}
          setTrigger={setTrigger}
        />
      </div>
    </>
  );
}

export default App;
