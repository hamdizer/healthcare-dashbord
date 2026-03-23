import HomeIcon from "../assets/icons/home.svg";
import PeopleIcon from "../assets/icons/people.svg";
import MessageIcon from "../assets/icons/message.svg";
import ScheduleIcon from "../assets/icons/schedule.svg";
import TransactionIcon from "../assets/icons/transactions.svg";
interface Link {
  name: string;
  url: string;
  icon: React.ReactNode;
}
export const Links: Link[] = [
  {
    name: "Overview",
    url: "/overview",
    icon: HomeIcon,
  },
  {
    name: "Profile",
    url: "/profile",
    icon: PeopleIcon,
  },
  {
    name: "Schedule",
    url: "/schedule",
    icon: ScheduleIcon,
  },
  {
    name: "Message",
    url: "/message",
    icon: MessageIcon,
  },
  {
    name: "Transactions",
    url: "/transactions",
    icon: TransactionIcon,
  },
];
