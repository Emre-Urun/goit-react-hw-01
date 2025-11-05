import "./App.css";
import Profile from "./Profile";
import user from "../userData.json";
import FriendList from "./FriendList";
import friends from "../friend.json";
import TransactionHistory from "./TransactionHistory";
import transactions from "../transactions.json";

function App() {
  const userData = user[0];

  return (
    <>
      <Profile
        name={userData.username}
        tag={userData.tag}
        location={userData.location}
        image={userData.avatar}
        stats={userData.stats}
      />
      <div className="friendListWrapper">
        {friends.map((friend) => {
          return (
            <FriendList
              key={friend.id}
              avatar={friend.avatar}
              name={friend.name}
              status={friend.isOnline}
            />
          );
        })}
      </div>
      <TransactionHistory items={transactions} />
    </>
  );
}

export default App;
