import { useEffect, useState } from "react";
import NavBar from "../components/NavBar";
import UserTable from "../components/UserTable";
// import useFetch from "../customHook/useFetch";
import axios from "axios";
import type { Ilogin } from "../interfaces/Ilogin";
import { toast } from "react-toastify";

const UserPage = () => {
  const [page, setPage] = useState<number>(1);
  const [totalPage, setTotalPage] = useState<number>(0);
  const [search, setSearch] = useState<string>("");
  const [users, setUsers] = useState<Ilogin[]>();
  const fetchUser = async () => {
    const res = await axios.get(
      `http://localhost:4000/api/user?page=${page}&limit=7`,
      {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
      }
    );
    if (res.data.success) {
      setUsers(res.data.data);
      setTotalPage(res.data.totalItems);
    }
  };
  useEffect(() => {
    // let { data } = useFetch<Ilogin[] | null | undefined>({
    //   url: `http://localhost:4000/api/user?page=${page}&limit=6`,
    //   method: "GET",
    //   headers: {
    //     Authorization: `Bearer ${localStorage.getItem("token")}`,
    //   },
    // });
    fetchUser();
    console.log(totalPage);
  }, [page]);
  return (
    <>
      <NavBar></NavBar>
      <div className="flex space-x-0.5 fixed top-27 justify-center items-center left-125">
        <input
          className="w-[50vw] h-[5vh] border rounded-2xl px-4 border-blue-600 dark:border-black"
          type="text"
          name="user"
          placeholder="Search User"
          value={search}
          onChange={(e) => {
            setSearch(e.target.value);
          }}
        />
      </div>
      <UserTable user={users} search={search}></UserTable>
      <div className="flex space-x-3 justify-center items-center fixed top-210 left-390">
        <button
          onClick={() => {
            if (page > 1) {
              setPage((prev) => prev - 1);
            }
          }}
          className="px-5 py-2 border hover:bg-blue-600 hover:text-white rounded-3xl font-bold cursor-pointer"
        >
          Prev Page
        </button>
        <p className="font-bold text-2xl">{page}</p>
        <button
          onClick={() => {
            if (page < totalPage) {
              setPage((prev) => prev + 1);
            } else {
              toast.error("No more users.");
            }
          }}
          className="px-5 py-2 hover:bg-blue-600 hover:text-white border rounded-3xl font-bold cursor-pointer"
        >
          Next Page
        </button>
      </div>
    </>
  );
};

export default UserPage;
