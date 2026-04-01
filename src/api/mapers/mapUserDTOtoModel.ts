import type { UserDTO, UserBM } from "../types";

// Маппер для одного пользователя
export const mapSingleUserDTOtoBM = (dto: UserDTO): UserBM => {
  return {
    id: dto.id,
    name: dto.name,
    username: dto.username,
    email: dto.email,
    address: {
      street: dto.address.street,
      suite: dto.address.suite,
      city: dto.address.city,
      zipcode: dto.address.zipcode,
      geo: {
        lat: dto.address.geo.lat,
        lng: dto.address.geo.lng,
      },
    },
    phone: dto.phone,
    website: dto.website,
    company: {
      name: dto.company.name,
      catchPhrase: dto.company.catchPhrase,
      bs: dto.company.bs,
    },
    uiState: { isArchived: false, isHidden: false },
  };
};

// Маппер для списка пользователей
export const mapUsersDTOtoBM = (dtos: UserDTO[]): UserBM[] => {
  return dtos.map((userDTO: UserDTO) => mapSingleUserDTOtoBM(userDTO));
};
