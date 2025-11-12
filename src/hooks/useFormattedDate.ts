import moment from 'moment';

export const useFormattedDate = (value: Date) => moment(value).format('MMMM Do YYYY h:mm');
