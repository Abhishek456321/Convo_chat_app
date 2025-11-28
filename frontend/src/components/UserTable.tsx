import { useNavigate } from "react-router-dom";
import type { Ilogin } from "../interfaces/Ilogin";
import { FaUserCircle } from "react-icons/fa";

const UserTable = ({
  user,
  search,
}: {
  user: Ilogin[] | null | undefined;
  search: string;
}) => {
  const navigate = useNavigate();
  return (
    <div className="fixed top-45 rounded-2xl h-[77vh] bg-black/10 px-8 py-10 flex flex-col   w-[60vw] left-95 ">
      {user
        ?.filter((i) => i.name.toLowerCase().includes(search))
        .map((user) => (
          <div
            onClick={() => {
              navigate(`/chat?mid=${user._id}`);
            }}
            key={user.name}
            className="flex space-x-2 py-7 px-15  w-full    hover:bg-black/10 cursor-pointer"
          >
            <FaUserCircle className="text-4xl ml-7  text-blue-600 dark:text-black"></FaUserCircle>
            <p className="font-bold ml-2 text-[17px]  ">{user.name}</p>
          </div>
        ))}
    </div>
  );
};

export default UserTable;
