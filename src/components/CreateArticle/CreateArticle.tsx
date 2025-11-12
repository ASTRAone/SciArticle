import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

import { useProfileInfo } from '@src/AuthProvider';
import { useCreateArticleMutation } from '@src/redux/article/article';
import { useGetTematicsQuery } from '@src/redux/publication/publication';
import { ScreenRoute } from '@src/types/Screen.routes.enum';

import { useAuthorized } from '@hooks/useAuthorized';
import { usePopupControls } from '@hooks/usePopupControls';

import { PopularAuthors } from '@components/PopularAuthors';
import { PopularPublications } from '@components/PopularPublications';
import { Form } from '@components/_shared/Form';
import { ModalAppError } from '@components/_shared/ModalAppError';

import { IArticleDTO, IArticleTopics, IOptionSelect } from '@src/types/Feed';
import { CreateArticleView } from './CreateArticleView';

type FormProps = {
  access: boolean;
  author: string;
  description: string;
  volume: number;
  doi: string;
  keywords?: IOptionSelect[];
  container_title: string;
  page: number;
  title: string;
  tome: number;
  topics: IOptionSelect[];
  date_parts: string;
  files: FileList;
};

export const CreateArticle: React.FC = () => {
  const navigate = useNavigate();
  const { isOpened, closePopup, openPopup } = usePopupControls();
  const isAuthorized = useAuthorized();

  const [bg, setBg] = useState<string | ArrayBuffer | null>('');
  const [isPublic, setIsPublic] = useState(true);
  const [backgroundFile, setBackgroundFile] = useState<File>();

  // Mutations
  const [createArticle, { isLoading: isLoadingCreateArticle }] = useCreateArticleMutation();

  // Query
  const { data: tematics } = useGetTematicsQuery(undefined, {
    skip: !isAuthorized,
  });

  const profile = useProfileInfo();

  const onSubmit = async (data: FormProps) => {
    const formData = new FormData();
    if (data.files) {
      Array.from(data.files).forEach((file) => {
        formData.append('pdf_file', file, file.name);
      });
    }
    if (backgroundFile) {
      formData.append('photo', backgroundFile, backgroundFile.name);
    }

    const formedTopics: IArticleTopics[] = data.topics.map(({ id, label }) => ({
      code: id,
      name: label,
    }));

    const formedKeywords: IArticleTopics[] = data?.keywords
      ? data?.keywords.map(({ label }) => ({
          code: label.toLocaleLowerCase().split(' ').join('-'),
          name: label,
        }))
      : [];

    if (profile?.user_id) {
      const payload: IArticleDTO = {
        user_id: profile?.user_id,
        name: data.title,
        description_work: data.description,
        is_archive: false,
        is_draft: false,
        is_lock: false,
        is_new: true,
        is_trend: true,
        is_deferred: false,
        article: {
          is_limited_access: data.access ?? false,
          authors: data.author,
          journal: data.container_title,
          years: data.date_parts,
          volumes: data.volume as number,
          pages: data.page,
          full_text: '',
          doi: data.doi ?? '',
          url: '',
          keywords: formedKeywords,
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
    } else {
      console.log('!isPublic', data);
    }
  };

  const gotToArticlePage = () => {
    navigate(-1);
  };

  return (
    <>
      <Form
        onSubmit={onSubmit}
        className="flex gap-[14px]"
        id="CreateArticle"
      >
        <CreateArticleView
          articleBg={bg}
          isLoadingCreateArticle={isLoadingCreateArticle}
          tematics={tematics}
          editArticleBg={setBg}
          goBack={gotToArticlePage}
          onChangeIsPublic={setIsPublic}
          onUploadBackground={setBackgroundFile}
        />
        <div className="flex flex-col gap-[15px]">
          <PopularAuthors user={profile?.user_id} />
          <PopularPublications user={profile?.user_id} />
        </div>
      </Form>
      <ModalAppError
        isOpen={isOpened}
        onClose={closePopup}
      />
    </>
  );
};
