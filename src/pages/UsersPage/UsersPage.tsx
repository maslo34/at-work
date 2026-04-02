import { useUsers } from "../../hooks/useUser";
import { useUserStore } from "../../store/userStore";
import { CardUser } from "../../shared/ui/CardUser";
import s from "./UsersPage.module.scss";
import { Layout } from "../../shared/ui/Layout";
import { useNavigate } from "react-router";
import { useEffect } from "react";
import { Loading } from "../../shared/ui/Loading";

export const UsersPage = () => {
  const navigate = useNavigate();
  const { data: users, isLoading, error } = useUsers();
  const { archiveUser, hideUser, restoreFromArchive, saveUserData, usersData } =
    useUserStore();

  useEffect(() => {
    if (users) {
      users.forEach((user) => {
        if (!usersData[user.id]) {
          const { status, ...userData } = user;
          saveUserData(user.id, userData);
        }
      });
    }
  }, [users, saveUserData, usersData]);
  console.log(isLoading);
  if (error) return <div>Error: {error.message}</div>;

  const activeUsers = users?.filter((u) => u.status === "active") || [];
  const archivedUsers = users?.filter((u) => u.status === "archived") || [];
  return (
    <Layout>
      <div className={s.content}>
        <div className={s.blok}>
          <h2 className={s.title}>Активные пользователи</h2>
          <div className={s.cardList}>
            {isLoading ? (
              <Loading />
            ) : (
              activeUsers.map((user) => (
                <CardUser
                  key={user.id}
                  isArchived={user.status === "archived" || false}
                  username={user.username}
                  address={user.address.city}
                  company={user.company.name}
                  onEdit={() => navigate(`/users/${user.id}`)}
                  onArchive={() => archiveUser(user.id)}
                  onHide={() => hideUser(user.id)}
                  onRestore={() => restoreFromArchive(user.id)}
                />
              ))
            )}
          </div>
        </div>

        <div className={s.blok}>
          <h2 className={s.title}>Архив</h2>
          {archivedUsers.length > 0 && (
            <div className={s.cardList}>
              {archivedUsers.map((user) => (
                <CardUser
                  key={user.id}
                  username={user.username}
                  address={user.address.city}
                  company={user.company.name}
                  isArchived={true}
                  onRestore={() => restoreFromArchive(user.id)}
                />
              ))}
            </div>
          )}
        </div>
      </div>
    </Layout>
  );
};
