import ReactTimeAgo from 'react-time-ago';

type PropDate = {
  date: number;
};

export default function LastSeen({ date }: PropDate) {
  return (
    <ReactTimeAgo
      date={date}
      locale="ru-Ru"
    />
  );
}
