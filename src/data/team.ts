export interface TeamMember {
  id: string;
  index: string;
  name: string;
  image?: string;
  isFilled: boolean;
}

export const teamData: TeamMember[] = [
  {
    id: "machii-01",
    index: "01",
    name: "Machii 01",
    image: "/team/machii-01.jpg",
    isFilled: true,
  },
  {
    id: "machii-02",
    index: "02",
    name: "Machii 02",
    isFilled: false,
  },
  {
    id: "machii-03",
    index: "03",
    name: "Machii 03",
    isFilled: false,
  },
  {
    id: "machii-04",
    index: "04",
    name: "Machii 04",
    image: "/team/machii-member-01.jpg",
    isFilled: true,
  },
  {
    id: "machii-05",
    index: "05",
    name: "Machii 05",
    image: "/team/machii-member-02.jpg",
    isFilled: true,
  },
  {
    id: "machii-06",
    index: "06",
    name: "Machii 06",
    image: "/team/machii-member-03.jpg",
    isFilled: true,
  },
  {
    id: "machii-07",
    index: "07",
    name: "Machii 07",
    isFilled: false,
  },
  {
    id: "machii-08",
    index: "08",
    name: "Machii 08",
    isFilled: false,
  },
];
