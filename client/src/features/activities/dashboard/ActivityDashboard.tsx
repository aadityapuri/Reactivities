import { Grid, Typography } from "@mui/material";
import ActivityList from "./ActivityList";
import { useActivities } from "../../../lib/hooks/useActivities";
import ActivityFilters from "./ActivityFilters";


export default function ActivityDashboard() {
  const { activities } = useActivities();

  if(!activities) return <Typography variant="h3">Loading...</Typography>

  return (
    <Grid container spacing={3}>
      <Grid size={7}>
        <ActivityList />
      </Grid>
      <Grid size={5}>
        <ActivityFilters />
      </Grid>
    </Grid>
  )
}