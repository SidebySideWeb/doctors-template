import examRoom from '../assets/clinic/exam-room.png';
import examTable from '../assets/clinic/exam-table.png';
import monitorPrintout from '../assets/clinic/monitor-printout.png';
import multiparameterMonitor from '../assets/clinic/multiparameter-monitor.png';
import philipsMonitor from '../assets/clinic/philips-monitor.png';
import type { ImageMetadata } from 'astro';

export type ClinicImageKey =
  | 'exam-room'
  | 'exam-table'
  | 'monitor-printout'
  | 'multiparameter-monitor'
  | 'philips-monitor';

export const clinicImages: Record<
  ClinicImageKey,
  { src: ImageMetadata; alt: string; caption: string }
> = {
  'exam-room': {
    src: examRoom,
    alt: 'Χώρος εξέτασης με κλίνη και εξοπλισμό παρακολούθησης',
    caption: 'Χώρος εξέτασης',
  },
  'exam-table': {
    src: examTable,
    alt: 'Εξεταστική κλίνη σε φωτεινό ιατρείο',
    caption: 'Εξεταστική κλίνη',
  },
  'monitor-printout': {
    src: monitorPrintout,
    alt: 'Οθόνη παρακολούθησης με εκτύπωση καταγραφής',
    caption: 'Καταγραφή ρυθμού',
  },
  'multiparameter-monitor': {
    src: multiparameterMonitor,
    alt: 'Πολυπαραμετρικός monitor ζωτικών σημείων',
    caption: 'Παρακολούθηση ζωτικών',
  },
  'philips-monitor': {
    src: philipsMonitor,
    alt: 'Οθόνη καρδιακής παρακολούθησης',
    caption: 'Καρδιακή παρακολούθηση',
  },
};

export const clinicGalleryOrder: ClinicImageKey[] = [
  'exam-room',
  'exam-table',
  'multiparameter-monitor',
  'philips-monitor',
  'monitor-printout',
];
