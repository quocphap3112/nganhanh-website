import { Grid, Card, CardContent, Typography } from "@mui/material";

const stats = [
  { title: "Tổng sản phẩm", value: 24 },
  { title: "Danh mục", value: 8 },
  { title: "Tin tức", value: 12 },
  { title: "Đối tác", value: 16 },
];

export default function Dashboard() {
  return (
    <>
      <Typography variant="h4" fontWeight={700} mb={3}>
        Dashboard
      </Typography>

      <Grid container spacing={3}>
        {stats.map((item) => (
          <Grid item xs={12} sm={6} md={3} key={item.title}>
            <Card>
              <CardContent>
                <Typography variant="body2" color="text.secondary">
                  {item.title}
                </Typography>
                <Typography variant="h4" fontWeight={700} mt={1}>
                  {item.value}
                </Typography>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>
    </>
  );
}