export type AdminHeaderState = {
  title: string;
  titleDescription: string;

  setTitle: (title: string) => void;
  setTitleDes: (title: string) => void;
};

export type HeaderChangeParams = {
  title: string;
  description?: string;
}
