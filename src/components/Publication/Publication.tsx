import React, { useEffect, useMemo, useRef } from 'react';
import { useNavigate, useParams } from 'react-router-dom';

import {
  useDislikedPublicationMutation,
  useFavoriteMutation,
  useGetArticleQuery,
  useLikedPublicationMutation,
  useUnfavoriteMutation,
} from '@src/redux/article/article';
import { eUserRoles } from '@src/redux/auth/auth';
import { CustomErrorResponse } from '@src/types/Error';
import { IArticleCardResponse } from '@src/types/Feed';
import { ScreenRoute } from '@src/types/Screen.routes.enum';

import { useAuthorized } from '@hooks/useAuthorized';
import { useFormattedDate } from '@hooks/useFormattedDate';
import { useResizeHeight } from '@hooks/useResizeHeigth';
import { useToast } from '@hooks/useToast';
import { useUserRole } from '@hooks/useUserRole';

import { Chip } from '@components/MainFeed/components/Chip';
import { MiniAuthorProfile } from '@components/MiniProfileAuthor/MiniProfileAuthor';
import { Favorite } from '@components/_shared/Favorite';
import { HelmetComponent } from '@components/_shared/HelmetComponent';
import { Icon } from '@components/_shared/Icon';
import { Like } from '@components/_shared/Like';
import PDFViewer from '@components/_shared/PdfViewer/PdfViewer';
import { Popup } from '@components/_shared/Popup';
import { CustomSpinner } from '@components/_shared/Spinner';
import { CustomTypography } from '@components/_shared/Typography';
import { usePopupControls } from '@hooks/usePopupControls';
import { CopyToClipboard } from 'react-copy-to-clipboard';

const DEFAULT_POST = '../../src/assets/images/post.png';
const DEFAULT_ARTICLE = '../../src/assets/images/article.png';

export const Publication: React.FC = () => {
  const { id: publication_id } = useParams();
  const { height } = useResizeHeight();
  const navigate = useNavigate();
  const toast = useToast();
  const isAuthorization = useAuthorized();
  const { role } = useUserRole();
  const timeRef = useRef<NodeJS.Timeout>();

  const { isOpened, openPopup, closePopup } = usePopupControls();

  // Query
  const {
    data: publication,
    isLoading,
    isSuccess,
  } = useGetArticleQuery(
    { publication_id },
    {
      skip: !publication_id,
      refetchOnMountOrArgChange: true,
    },
  );

  // Mutations
  const [likedPublication, { error: errorLiked }] = useLikedPublicationMutation();
  const [dislikedPublication, { error: errorDisliked }] = useDislikedPublicationMutation();

  const [favoritePublication, { error: errorFavorite }] = useFavoriteMutation();
  const [unFavoritePublication, { error: errorUnFavorite }] = useUnfavoriteMutation();

  const document = useMemo(
    () => publication && (publication?.article ?? publication?.post),
    [publication],
  );

  const onNavigateToUser = (id: string) => {
    navigate(`/${ScreenRoute.USER}/${id}`);
  };

  const onNavigateToLogin = (value: string) => {
    navigate(value);
  };

  const toggleLikedPublication = async () => {
    if (publication?.is_liked_by_current_user) {
      await dislikedPublication(publication?.id as string);

      if (errorDisliked) {
        toast.error({
          text: (errorDisliked as CustomErrorResponse)?.data?.detail,
        });
      }
    } else {
      await likedPublication(publication?.id as string);

      if (errorLiked) {
        toast.error({
          text: (errorLiked as CustomErrorResponse)?.data?.detail,
        });
      }
    }
  };

  const toggleFavoritePublication = async () => {
    if (publication?.is_saved_to_favorite) {
      const res = (await unFavoritePublication(
        publication?.id as string,
      )) as unknown as IArticleCardResponse;
      if (res?.data?.id) {
        toast.successCancel({
          text: 'Публикация успешно удалена из избранного',
        });
      }
      if (errorUnFavorite) {
        toast.error({
          text: (errorUnFavorite as CustomErrorResponse)?.data?.detail,
        });
      }
    } else {
      const res = (await favoritePublication(
        publication?.id as string,
      )) as unknown as IArticleCardResponse;
      if (res?.data?.id) {
        toast.success({
          text: 'Публикация успешно добавлена в избранное',
        });
      }
      if (errorFavorite) {
        toast.error({
          text: (errorFavorite as CustomErrorResponse)?.data?.detail,
        });
      }
    }
  };

  useEffect(() => {
    if (isOpened) {
      timeRef.current = setTimeout(() => {
        closePopup();
      }, 2000);
    }

    if (!isOpened) {
      return clearTimeout(timeRef?.current);
    }
  }, [isOpened]);

  const onCopy = () => {
    openPopup();
  };

  const ChipTopics = useMemo(
    () =>
      publication?.topics.map(({ name, code }) => (
        <Chip
          key={code}
          text={name}
          className="py-[4px] px-[10px] bg-sub-primary-100 text-ellipsis text-black"
        />
      )),
    [publication],
  );

  const articleKeywords = useMemo(
    () => publication?.article?.keywords.map(({ name }) => name).join(', '),
    [publication?.article?.keywords],
  );

  return (
    <>
      {!isLoading && isSuccess ? (
        <div className="flex justify-between align-start gap-2.5">
          <div
            className="overflow-y-auto px-[15px] flex flex-col gap-[15px] w-full h-fit bg-white py-[20px]"
            style={{ height: `${height - 100}px` }}
          >
            <div className="flex gap-2.5 w-full">
              <div
                className={
                  publication?.photo
                    ? ''
                    : 'flex items-center justify-center w-[200px] h-[200px] bg-cover rounded-[9px]'
                }
              >
                <img
                  src={
                    publication?.photo ?? (publication?.article ? DEFAULT_ARTICLE : DEFAULT_POST)
                  }
                  alt="Author"
                  className={
                    publication?.photo
                      ? 'w-[250px] h-[300px] bg-cover rounded-[9px] object-cover'
                      : 'w-[100px] h-[100px] bg-cover rounded-[9px]'
                  }
                />
              </div>
              <div className="w-full">
                <div className="flex justify-between">
                  <div className="flex items-center gap-[11px]">
                    <Chip
                      key="publication"
                      text={publication?.article ? 'Статья' : 'Пост'}
                      className="py-[4px] px-[10px] bg-primary-100 text-white"
                    />
                    {ChipTopics}
                  </div>
                  {publication?.article?.doi && (
                    <div>
                      <Popup
                        isOpened={isOpened}
                        trigger={
                          <CopyToClipboard
                            text={publication?.article?.doi}
                            onCopy={onCopy}
                          >
                            <div className="flex cursor-pointer items-center">
                              <CustomTypography
                                variant="small"
                                className="px-[8px] py-[5px] text-light-gray-100 bg-light-gray-50 rounded-xl"
                              >
                                Скопировать DOI
                              </CustomTypography>
                              <Icon
                                type="doi"
                                className="w-[40px]"
                              />
                            </div>
                          </CopyToClipboard>
                        }
                      >
                        <CustomTypography variant="small">DOI скопирован</CustomTypography>
                      </Popup>
                    </div>
                  )}
                </div>
                <div className="flex flex-col gap-[11px] mt-[10px]">
                  <CustomTypography className="text-sm">
                    {useFormattedDate(publication?.created_at)}
                  </CustomTypography>
                  {publication?.article && (
                    <div className="p-[10px] rounded-lg bg-[#F9FBFF] border-gray border-2 w-full">
                      <div className="flex gap-[5px] items-center">
                        <CustomTypography className="text-md font-bold">Авторы:</CustomTypography>
                        <CustomTypography className="text-md">{document?.authors}</CustomTypography>
                      </div>
                      <div className="flex gap-[5px] items-center">
                        <CustomTypography className="text-md font-bold">Журнал:</CustomTypography>
                        <CustomTypography className="text-md">{document?.journal}</CustomTypography>
                      </div>
                      <div className="flex gap-[5px] items-center">
                        <CustomTypography className="text-md font-bold">
                          Ключевые слова:
                        </CustomTypography>
                        <CustomTypography>{articleKeywords}</CustomTypography>
                      </div>
                      <div className="flex gap-[5px] items-center">
                        <CustomTypography className="text-md font-bold">
                          Дата публикации:
                        </CustomTypography>
                        <CustomTypography>{document?.years}</CustomTypography>
                      </div>
                    </div>
                  )}
                  <CustomTypography className="text-xl font-bold uppercase">
                    {publication?.name}
                  </CustomTypography>
                  <div>{publication?.description_work}</div>
                </div>
              </div>
            </div>
            <hr className="" />
            <CustomTypography
              className="bold-bold"
              variant="h4"
            >
              Текст {publication?.article ? 'статьи' : 'поста'}
            </CustomTypography>
            {!publication?.article && <div>{document?.full_text}</div>}
            {publication?.article?.pdf_file && <PDFViewer url={publication?.article?.pdf_file} />}
            {isAuthorization &&
              [eUserRoles.SCI_ADMIN, eUserRoles.USER].includes(role as eUserRoles) && (
                <div className="flex flex-1 justify-end items-end mr-[20px] gap-[10px]">
                  <div>
                    <Favorite
                      count={publication?.favorites_count ?? 0}
                      onClick={toggleFavoritePublication}
                      classNameIcon={`${
                        publication?.is_saved_to_favorite
                          ? 'text-primary-hover-100'
                          : 'text-blue-700 opacity-30'
                      } w-[28px]`}
                    />
                  </div>
                  <div>
                    <Like
                      count={publication?.likes_count ?? 0}
                      onClick={toggleLikedPublication}
                      classNameIcon={`${
                        publication?.is_liked_by_current_user
                          ? 'text-primary-hover-100'
                          : 'text-blue-700 opacity-30'
                      } w-[28px]`}
                    />
                  </div>
                </div>
              )}
          </div>
          {publication?.author && (
            <div className="flex flex-col gap-[15px] justify-start">
              <MiniAuthorProfile
                isMe={publication.is_author_me}
                file={publication?.article ? publication?.article.pdf_file : undefined}
                author={publication?.author}
                onNavigateToUser={() => onNavigateToUser(publication?.author?.profile_id as string)}
                onNavigateToLogin={onNavigateToLogin}
              />
            </div>
          )}
        </div>
      ) : (
        <div className="w-full h-screen flex justify-center items-center">
          <CustomSpinner
            className="w-[80px] h-[80px] text-sub-primary-100"
            color="blue"
          />
        </div>
      )}
      <HelmetComponent
        helmetName={publication?.name}
        helmetDescription={publication?.description_work}
      />
    </>
  );
};
