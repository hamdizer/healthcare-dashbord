import Grid from "@mui/material/Grid";
import Profile from "../components/Profile/Profile";
import { messagesData } from "../constants/dataProfile";
import Messages from "../components/Messages/Messages";
import { LabResults } from "../components/LabResults/LabResults";
import DiagonsticList from "../components/Diagnosis/DiagnosticList/DiagosticList";
import DiagnosisHistory from "../components/Diagnosis/DiagnosisHistory/DiagnosisHistory";
import { useDispatch } from "react-redux";
import { AppDispatch } from "../store";
import { useEffect } from "react";
import { fetchAllProfilesData } from "../store/profile/actions";

const Container = () => {
  const dispatch = useDispatch<AppDispatch>();

  useEffect(() => {
    dispatch(fetchAllProfilesData());
  }, [dispatch]);

  return (
    <Grid paddingInline={"1rem"} pb={"2rem"} container spacing={3}>
      <Grid mt={"2rem"} size={{ md: 3, sm: 12, xs: 12 }}>
        <Messages data={messagesData} />
      </Grid>
      <Grid
        display={"flex"}
        flexDirection={"column"}
        width={"80%"}
        mt={"2rem"}
        justifyContent={"space-between"}
        size={{ md: 6, sm: 12, xs: 12 }}
      >
        <DiagnosisHistory />
        <DiagonsticList />
      </Grid>
      <Grid
        display={"flex"}
        flexDirection={"column"}
        justifyContent={"space-between"}
        mb={"5rem"}
        padding={0}
        size={{ md: 3, sm: 12, xs: 12 }}
      >
        <Profile />
        <LabResults />
      </Grid>
    </Grid>
  );
};
export default Container;
