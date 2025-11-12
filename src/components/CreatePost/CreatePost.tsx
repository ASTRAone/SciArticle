import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

import { useProfileInfo } from '@src/AuthProvider';
import { IArticleDTO, useCreateArticleMutation } from '@src/redux/article/article';
import { useProfileInfoQuery } from '@src/redux/profile/profile';
import { useGetTematicsQuery } from '@src/redux/publication/publication';
import { useAppSelector } from '@src/redux/store';
import { ScreenRoute } from '@src/types/Screen.routes.enum';

import { usePopupControls } from '@hooks/usePopupControls';

import { PopularAuthors } from '@components/PopularAuthors';
import { PopularPublications } from '@components/PopularPublications';
import { Form } from '@components/_shared/Form';
import { ModalAppError } from '@components/_shared/ModalAppError';

import { CreatePostView } from './CreatePostView';

export const CreatePost: React.FC = () => {
  const token = useAppSelector((store) => store.auth.access_token);
  const navigate = useNavigate();
  const [bg, setBg] = useState<string | ArrayBuffer | null>('');
  const [isPublic, setIsPublic] = useState(true);
  // const [files, setFiles] = useState<FileList | File[]>();
  const [backgroundFile, setBackgroundFile] = useState<File>();
  const { isOpened, closePopup, openPopup } = usePopupControls();

  // Mutations
  const [createArticle, { isLoading: isLoadingCreateArticle }] = useCreateArticleMutation();
  const { refetch: refetchProfileUser } = useProfileInfoQuery(undefined, {
    skip: !token,
  });

  const { data: tematics } = useGetTematicsQuery(undefined, {
    skip: !token,
  });

  const profile = useProfileInfo();

  type FormProps = {
    name: string;
    fullText: string;
    description: string;
    tematics: [];
  };

  const onSubmit = async (data: FormProps) => {
    const formData = new FormData();

    if (backgroundFile) {
      formData.append('photo', backgroundFile, backgroundFile.name);
    }

    const formedTopics = data.tematics.map((item: { id: string; label: string }) => {
      return { code: item?.id, name: item.label };
    });

    if (profile?.user_id) {
      const payload: IArticleDTO = {
        user_id: profile?.user_id,
        name: data.name,
        description_work: data.description,
        is_archive: false,
        is_draft: false,
        is_lock: false,
        is_new: true,
        is_trend: true,
        is_deferred: false,
        post: {
          full_text: data.fullText,
        },
        topics: formedTopics,
      };
      formData.append('publication', JSON.stringify(payload));
    }

    if (isPublic) {
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      const res: any = await createArticle(formData);
      if (res?.detail) {
        openPopup();
      } else {
        navigate(`/${ScreenRoute.FEED}`);
      }

      await refetchProfileUser();
    } else {
      console.log('!isPublic', data);
    }
  };

  const gotToArticlePage = () => {
    navigate(-1);
  };

  return (
    <>
      <div>
        <Form
          onSubmit={onSubmit}
          className="flex gap-[14px]"
          id="CreatePost"
        >
          <CreatePostView
            tematics={tematics}
            isLoading={isLoadingCreateArticle}
            postBg={bg}
            goBack={gotToArticlePage}
            onChangeIsPublic={setIsPublic}
            onUploadBackground={setBackgroundFile}
            editPostBg={setBg}
          />
          <div className="flex flex-col gap-[15px]">
            <PopularAuthors user={profile?.user_id} />
            <PopularPublications user={profile?.user_id} />
          </div>
        </Form>
      </div>
      <ModalAppError
        isOpen={isOpened}
        onClose={closePopup}
      />
    </>
  );
};
