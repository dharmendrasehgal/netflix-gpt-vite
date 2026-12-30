import { signOut } from "firebase/auth"
import { useNavigate } from "react-router"
import { auth } from '../utils/firebase.config'
import { useSelector } from "react-redux";

const Header = () => {
  const navigte = useNavigate();
  const user = useSelector((store) => store?.user);

  const handleSignOut = () => {
    signOut(auth)
    .then(() => {
      navigte('/')
    })
    .catch(() => {
      navigte('/error');
    })
  }
  return (
    <div className="absolute w-screen px-8 py-2 bg-gradient-to-b from-black z-10 flex justify-between">
        <img src="https://occ.a.nflxso.net/dnmt/api/v6/iL4oJVDYZ8KLSrJ6eG2OwtghbfQ/AAAAAS6l27Vlg_wxQ-yA9fRU5ACyEbvDusVWAvGSsm1FIsZ-I7pe9LWOTyLiZsiZnErgGXdsu47uK6pD6hEUP-KSSnGkP3XCE3mwQ21wKhpQXOyTYkX44jQUUpRDmdM8GLl8KfffPfJUTXk.svg" alt="logo"
        className="w-40" />
        {user && (
          <div className="flex p-2">
            <img className="w-12 h-12 rounded-lg m-2" alt="usericon" src={user?.photoURL} />
            <button onClick={handleSignOut} className="font-bold text-white">
              (Sign Out)
            </button>
          </div>
        )}
    </div>
  )
}

export default Header