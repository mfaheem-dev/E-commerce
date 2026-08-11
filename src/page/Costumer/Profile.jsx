import React from "react";
import styles from "./Profile.module.css";

const Profile = () => {
  const user = JSON.parse(localStorage.getItem("user"));

  if (!user) {
    return (
      <div className={styles.container}>
        <h2>User not found</h2>
      </div>
    );
  }

  return (
    <div className={styles.container}>
      <div className={styles.profileCard}>
        <div className={styles.avatar}>
          {user.name?.charAt(0).toUpperCase()}
        </div>

        <h1 className={styles.title}>My Profile</h1>

        <div className={styles.info}>
          <div className={styles.row}>
            <span className={styles.label}>Name</span>
            <span className={styles.value}>{user.name}</span>
          </div>

          <div className={styles.row}>
            <span className={styles.label}>Email</span>
            <span className={styles.value}>{user.email}</span>
          </div>

          <div className={styles.row}>
            <span className={styles.label}>Role</span>
            <span className={styles.value}>{user.role}</span>
          </div>

          <div className={styles.row}>
            <span className={styles.label}>User ID</span>
            <span className={styles.value}>{user._id}</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;
