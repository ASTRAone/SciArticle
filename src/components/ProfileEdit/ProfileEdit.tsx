import React from 'react';

import { useProfileInfo } from '@src/AuthProvider';
import { IProfilePayload, useUpdateProfileMutation } from '@src/redux/profile/profile';
import { CustomDataResponse } from '@src/types/Error';

import { usePopupControls } from '@hooks/usePopupControls';
import { useToast } from '@hooks/useToast';

import { Form } from '@components/_shared/Form';
import { PopularAuthors } from '@components/PopularAuthors';
import { PopularPublications } from '@components/PopularPublications';

import { useUserRole } from '@hooks/useUserRole';
import { eUserRoles } from '@src/redux/auth/auth';
import { ModalEditPass } from './components/ModalEditPass';
import { ProfileEditView } from './ProfileEdit.view';

export const ProfileEdit: React.FC = () => {
  const { isOpened, openPopup, closePopup } = usePopupControls();
  const toast = useToast();
  const profile = useProfileInfo();
  const { role } = useUserRole();

  // Mutations
  const [updateProfile, { isLoading: isLoadingUpdateProfile }] = useUpdateProfileMutation();

  const formData = new FormData();

  const addPhotoToFormData = (file: File) => {
    formData.append('profile_picture', file);
  };

  const onSumbit = async (data: IProfilePayload) => {
    const formedTopics = data.topics.map((item) => ({
      code: item.code,
      name: item.name,
    }));

    const payload = {
      username: data.username ?? null,
      first_name: data.first_name ?? null,
      last_name: data.last_name ?? null,
      email: data.email ?? null,
      phone: data.phone ?? null,
      bio: data.bio ?? null,
      topics: formedTopics ?? [],
    };

    formData.append('profile_data', JSON.stringify(payload));
    const res = (await updateProfile(formData)) as CustomDataResponse;

    if (res?.data) {
      toast.success({
        text: 'Данные профиля успешно обновлены',
      });
    } else {
      toast.error({
        text: 'Произошла ошибка при обновлении профиля',
      });
    }
  };

  // TODO сделать проверку на измененные данные, чтобы нельзя было отправить форму, где данные не изменены
  return (
    <>
      <Form
        onSubmit={onSumbit}
        className="flex"
        id="ProfileEdit"
      >
        <ProfileEditView
          openEditPass={openPopup}
          uploadFiles={addPhotoToFormData}
          isLoading={isLoadingUpdateProfile}
        />
        {[eUserRoles.SCI_ADMIN, eUserRoles.USER].includes(role as eUserRoles) && (
          <div className="ml-[10px] flex flex-col gap-[15px]">
            <PopularAuthors user={profile?.user_id} />
            <PopularPublications user={profile?.user_id} />
          </div>
        )}
      </Form>

      {isOpened && (
        <ModalEditPass
          open={isOpened}
          onClose={closePopup}
        />
      )}
    </>
  );
};
