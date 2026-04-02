import { cn } from "../../utility/classnames";
import { Dropdown, type DropdownItem } from "../Dropdown/Dropdown";
import s from "./CardUser.module.scss";

import placeholderImageCard from "./assets/placeholderImageCard.png";

interface CardProps {
  username: string;
  address: string;
  company: string;
  isArchived: boolean;
  onEdit?: () => void;
  onArchive?: () => void;
  onHide?: () => void;
  onRestore?: () => void;
}

export const CardUser = ({
  username,
  address,
  company,
  isArchived = false,
  onEdit,
  onArchive,
  onHide,
  onRestore,
}: CardProps) => {
  const dropdownItems: DropdownItem[] = isArchived
    ? [
        {
          label: "Восстановить",
          onClick: () => onRestore?.(),
        },
      ]
    : [
        {
          label: "Редактировать",
          onClick: () => onEdit?.(),
        },
        {
          label: "Архивировать",
          onClick: () => onArchive?.(),
        },
        {
          label: "Скрыть",
          onClick: () => onHide?.(),
        },
      ];
  return (
    <div className={s.card}>
      <div className={s.imageWrapper}>
        <img
          src={placeholderImageCard}
          className={cn(s.image, isArchived && s.imageArchived)}
        />
      </div>
      <div className={s.information}>
        <div className={s.infoBlok}>
          <div className={s.userInfo}>
            <p className={cn(s.username, isArchived && s.usernameArchived)}>
              {username}
            </p>
            <p className={cn(s.company, isArchived && s.companyArchived)}>
              {company}
            </p>
          </div>
          <Dropdown items={dropdownItems} position="right" />
        </div>
        <p className={cn(s.address, isArchived && s.addressArchived)}>
          {address}
        </p>
      </div>
    </div>
  );
};
