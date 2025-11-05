import css from "./FriendList.module.css";

function FriendList({ avatar, name, status }) {
  return (
    <div className={css.container}>
      <img className={css.avatar} src={avatar} alt="user avatar" width="48" />
      <p className={css.name}>{name}</p>
      <p className={status ? css.online : css.offline}>
        {status ? "Online" : "Offline"}{" "}
      </p>
    </div>
  );
}

export default FriendList;
