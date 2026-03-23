import Menu from "../components/Menu/Menu";
import { Links } from "../constants/links";
import { Avatar, Box, Card } from "@mui/material";
import { ReactComponent as TechCardLogo } from "../logo.svg";
import { ReactComponent as SettingsIcon } from "../assets/icons/settings.svg";
import { ReactComponent as MoreIcon } from "../assets/icons/more.svg";
import { useDispatch, useSelector, useStore } from "react-redux";
import { AppDispatch, RootState } from "../store/profile";
import { fetchAllProfilesData } from "../store/profile/actions";
import { useEffect } from "react";
const Header = () => {
  const dispatch = useDispatch<AppDispatch>();
  useEffect(() => {
    dispatch(fetchAllProfilesData());
  }, [dispatch]);
  const { data, loading, error } = useSelector(
    (state: RootState) => state.profile,
  );

  return (
    <Card
      style={{
        background: "#FFFFFF",
        opacity: 1,
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        borderRadius: "70px",
        marginInline: "1rem",
        padding: "0.5rem",
      }}
    >
      <TechCardLogo />
      <Menu links={Links} />;
      <Box display={"flex"} pr={"1rem"} alignItems={"center"}>
        <Avatar src={data.profile_picture} alt="profile_picture" />
        <Box display={"flex"} flexDirection={"column"} ml={1} mr={2}>
          <h5 style={{ margin: 0 }}>Dr. Jose Simmons</h5>
          <h6 style={{ margin: 0 }}>General Practitioner</h6>
        </Box>
        <Box display={"flex"} justifyContent={"space-between"} gap={1.5}>
          <SettingsIcon style={{ cursor: "pointer" }} />
          <Box
            sx={{
              width: "1px",
              height: "100%",
              backgroundColor: "#EDEDED",
              border: "1px solid #EDEDED ",
            }}
          ></Box>
          <MoreIcon style={{ cursor: "pointer" }} />
        </Box>
      </Box>
    </Card>
  );
};
export default Header;
