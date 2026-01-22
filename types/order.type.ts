import { ReactNode } from 'react';

type IFilter = {
  text: string;
  value: string;
};

export type IColumn = {
  title: string;
  className?: string;
  dataIndex?: string;
  key: string;
  render?: (value: any) => ReactNode;
  align?: 'left' | 'right' | 'center';
  sorter?: (a: any, b: any) => number;
  filters?: IFilter[];
  onFilter?: (value: any, record: any) => boolean;
};

export type IStatus = {
  [key: string]: ReactNode;
};
