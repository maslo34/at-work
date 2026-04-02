import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";

import { Layout } from "../../shared/ui/Layout";
import { Modal } from "../../shared/ui/Modal";
import { TextField } from "../../shared/ui/TextField";
import { Button } from "../../shared/ui/Button";
import { cn } from "../../shared/utility/classnames";

import { editUserSchema } from "../../shared/validation/userValidationCard";

import { useUserStore } from "../../store/userStore";

import fotoUser from "./assets/fotoUser.png";
import arrowLeft from "./assets/arrow-left.svg";
import statusCheckBox from "./assets/statusCheckBox.svg";

import s from "./UserDetailsPage.module.scss";

type EditUserFormValues = z.infer<typeof editUserSchema>;

export const UserDetailsPage = () => {
  const { id } = useParams<{ id: string }>();
  const { saveUserData, getUserData } = useUserStore();

  const navigate = useNavigate();

  const user = id ? getUserData(Number(id)) : undefined;
  if (!user) return <div className={s.error}>User not found</div>;

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<EditUserFormValues>({
    resolver: zodResolver(editUserSchema),
    defaultValues: {
      name: "",
      username: "",
      email: "",
      city: "",
      phone: "",
      companyName: "",
    },
  });

  const [isModalOpen, setIsModalOpen] = useState(false);

  useEffect(() => {
    if (user) {
      reset({
        name: user.name || "",
        username: user.username || "",
        email: user.email || "",
        city: user.address?.city || "",
        phone: user.phone || "",
        companyName: user.company?.name || "",
      });
    }
  }, [user, reset]);

  const handleModalClose = () => {
    setIsModalOpen(false);
  };

  const onSubmit = (data: EditUserFormValues) => {
    if (id) {
      saveUserData(Number(id), {
        name: data.name,
        username: data.username,
        email: data.email,
        address: {
          street: user.address.street,
          geo: {
            lat: user.address.geo.lat,
            lng: user.address.geo.lng,
          },
          city: data.city,
          suite: user.address.suite,
          zipcode: user.address.zipcode,
        },
        phone: data.phone,
        company: {
          name: data.companyName,
          bs: user.company.bs,
          catchPhrase: user.company.catchPhrase,
        },
      });
    }
    setIsModalOpen(true);
  };

  return (
    <Layout>
      <Modal isOpen={isModalOpen} onClose={handleModalClose} autoClose={4000}>
        <div className={s.modalContent}>
          <img
            src={statusCheckBox}
            alt="statusCheckBox"
            className={s.statusCheckBox}
          />
          <p className={s.textModal}>Изменения сохранены!</p>
        </div>
      </Modal>
      <div className={s.buttonBackf} onClick={() => navigate("/")}>
        <img src={arrowLeft} alt="buttonBack" className={s.arrowLeft} />
        <p className={s.buttonBack}>Назад</p>
      </div>
      <div className={s.container}>
        <div className={s.settingBlok}>
          <img src={fotoUser} alt="fotoUser" className={s.fotoUser} />
          <div className={s.settingList}>
            <p className={cn(s.active, s.settingElem)}>Данные профиля</p>
            <p className={cn(s.nActive, s.settingElem)}>Рабочее пространство</p>
            <p className={cn(s.nActive, s.settingElem)}>Приватность</p>
            <p className={cn(s.nActive, s.settingElem)}>Безопасность</p>
          </div>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className={s.form}>
          <h3 className={s.title}>Данные профиля</h3>

          <div className={s.fields}>
            <TextField
              label="Имя"
              placeholder="Введите имя"
              {...register("name")}
              error={errors.name?.message}
            />

            <TextField
              label="Никнейм"
              placeholder="Введите никнейм"
              {...register("username")}
              error={errors.username?.message}
            />

            <TextField
              label="Почта"
              type="email"
              placeholder="Введите email"
              {...register("email")}
              error={errors.email?.message}
            />

            <TextField
              label="Город"
              placeholder="Введите город"
              {...register("city")}
              error={errors.city?.message}
            />

            <TextField
              label="Телефон"
              type="tel"
              placeholder="Введите телефон"
              {...register("phone")}
              error={errors.phone?.message}
            />

            <TextField
              label="Название компании"
              placeholder="Введите название компании"
              {...register("companyName")}
              error={errors.companyName?.message}
            />
          </div>

          <Button type="submit" disabled={isSubmitting} className={s.saveBtn}>
            {isSubmitting ? "Сохранение..." : "Сохранить"}
          </Button>
        </form>
      </div>
    </Layout>
  );
};
