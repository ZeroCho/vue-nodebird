import moment from 'moment';
import 'moment/locale/ko';

export default defineNuxtPlugin(() => ({ provide: { moment } }));
