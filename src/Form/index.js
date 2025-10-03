import { useEffect, useState } from "react";
import api from "../Route";

function Form({ setUser, setTrigger, updates, setOpen, setUpdates }) {
  const [dataList, setDataList] = useState({});

  useEffect(() => {
    setDataList({ ...updates });
  }, [updates]);

  function handleChange(name, value) {
    setDataList(() => ({ ...dataList, [name]: value }));
  }

  async function handleSubmit(params) {
    params.preventDefault();

    if (updates.id) {
      try {
        const res = await api.put(`/client/${updates.id}`, dataList);
        console.log(res.data);
        setTrigger((prev) => !prev);
        setOpen(true);
      } catch (error) {
        console.log(error);
      }
    } else {
      try {
        const res = await api.post("/client", dataList);
        console.log("data", res.data);
        setDataList(res.data);
        setTrigger((prev) => !prev);
        setOpen(true);
      } catch (error) {
        console.log(error);
      }
    }
    setUpdates([]);
    setDataList({});
  }

  return (
    <>
      <form onSubmit={handleSubmit}>
        <label>fname</label>
        <input
          value={dataList.name ?? ""}
          onChange={(e) => handleChange("name", e.target.value)}
        />
        <label>mname</label>
        <input
          value={dataList.mname ?? ""}
          onChange={(e) => handleChange("mname", e.target.value)}
        />
        <label>lname</label>
        <input
          value={dataList.fname ?? ""}
          onChange={(e) => handleChange("fname", e.target.value)}
        />
        <button type="submit">Submit</button>
      </form>
    </>
  );
}

export default Form;
