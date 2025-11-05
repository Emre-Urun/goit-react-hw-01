import css from "./Profile.module.css";

function Profile({ name, tag, location, image, stats }) {
  return (
    <div className={css.container}>
      <div className={css.userAvatar}>
        <img className={css.avatarimg} src={image} alt="User Avatar" />
        <p className={css.avatarName}>{name}</p>
        <p className={css.avatarTagLoc}>@{tag}</p>
        <p className={css.avatarTagLoc}>{location}</p>
      </div>
      <ul className={css.statsList}>
        <li className={css.statsListİtem}>
          <span className={css.statsİtemContent}>Follewes</span>
          <span className={css.statsİtemContent}>{stats.followers}</span>
        </li>
        <li className={css.statsListİtem}>
          <span className={css.statsİtemContent}>Views</span>
          <span className={css.statsİtemContent}> {stats.views}</span>
        </li>
        <li className={css.statsListİtem}>
          <span className={css.statsİtemContent}>Likes</span>
          <span className={css.statsİtemContent}>{stats.likes}</span>
        </li>
      </ul>
    </div>
  );
}

export default Profile;
