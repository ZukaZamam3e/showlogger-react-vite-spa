import { YearStatDataModel } from '../../../models/YearStatDataModel';
import {
  Button,
  Card,
  CardContent,
  CardHeader,
  ImageList,
  ImageListItem,
  Stack,
  Typography,
  CircularProgress,
  Tooltip,
} from '@mui/material';
import Grid from '@mui/material/Unstable_Grid2';
import { YearStatModel } from '../../../models/YearStatModel';
import { useState } from 'react';
import ContentCopyIcon from '@mui/icons-material/ContentCopy';
import { statApi } from '../../../api/statApi';

interface YearStatSummaryCardProps {
  title: string;
  yearStat: YearStatModel;
  yearStatData: YearStatDataModel[];
}

export const YearStatSummaryCard = (props: YearStatSummaryCardProps) => {
  const [isExporting, setIsExporting] = useState(false);
  const [copyMessage, setCopyMessage] = useState('Copy as PNG');
  const { exportYearStatAsPng } = statApi();

  const handleCopyAsPng = async () => {
    setIsExporting(true);
    setCopyMessage('Exporting...');

    try {
      const pngBlob = await exportYearStatAsPng(
        props.title,
        props.yearStat,
        Array.from(props.yearStatData),
      );

      // Copy to clipboard
      await navigator.clipboard.write([
        new ClipboardItem({
          'image/png': pngBlob,
        }),
      ]);

      setCopyMessage('Copied!');
      setTimeout(() => setCopyMessage('Copy as PNG'), 2000);
      setIsExporting(false);
    } catch (error) {
      console.error('Error exporting as PNG:', error);

      // Fallback: Download
      try {
        const pngBlob = await exportYearStatAsPng(
          props.title,
          props.yearStat,
          Array.from(props.yearStatData),
        );

        const url = URL.createObjectURL(pngBlob);
        const link = document.createElement('a');
        link.href = url;
        link.download = `year-stats-${props.yearStat.year}.png`;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        URL.revokeObjectURL(url);

        setCopyMessage('Downloaded!');
        setTimeout(() => setCopyMessage('Copy as PNG'), 2000);
      } catch (downloadError) {
        console.error('Error downloading image:', downloadError);
        setCopyMessage('Copy failed');
        setTimeout(() => setCopyMessage('Copy as PNG'), 2000);
      }
      setIsExporting(false);
    }
  };

  const seasonsWatched =
    props.yearStat.tvSeasonCnt > 0 ? (
      <Typography variant="body2" color="text.primary">
        Seasons: {props.yearStat.tvSeasonCnt}
      </Typography>
    ) : (
      <></>
    );

  const tvTime =
    props.yearStat.tvRuntime !== null ? (
      <Typography variant="body2" color="text.primary">
        {props.yearStat.tvRuntimeZ}
      </Typography>
    ) : (
      <></>
    );

  const movieTime =
    props.yearStat.moviesRuntime !== null ? (
      <Typography variant="body2" color="text.primary">
        {props.yearStat.moviesRuntimeZ}
      </Typography>
    ) : (
      <></>
    );

  const amcTime =
    props.yearStat.amcRuntime !== null ? (
      <Typography variant="body2" color="text.primary">
        {props.yearStat.amcRuntimeZ}
      </Typography>
    ) : (
      <></>
    );
  return (
    <Card
      sx={{
        display: 'flex',
        width: '500px',
        flexDirection: 'column',
      }}
    >
      <CardHeader
        title={props.title}
        action={
          <Tooltip title={copyMessage}>
            <Button
              size="small"
              onClick={handleCopyAsPng}
              disabled={isExporting}
              startIcon={
                isExporting ? (
                  <CircularProgress size={20} />
                ) : (
                  <ContentCopyIcon />
                )
              }
            >
              {isExporting ? 'Exporting' : 'Copy PNG'}
            </Button>
          </Tooltip>
        }
      />
      <CardContent>
        <Stack spacing={1}>
          <Typography variant="body2" color="text.primary">
            TV: {props.yearStat.tvCnt}
            {seasonsWatched}
          </Typography>
          {tvTime}
          <Typography variant="body2" color="text.primary">
            Movie: {props.yearStat.moviesCnt}
          </Typography>
          {movieTime}
          <Typography variant="body2" color="text.primary">
            AMC: {props.yearStat.amcCnt}
          </Typography>
          {amcTime}
        </Stack>
      </CardContent>
      <ImageList cols={8} rowHeight={86}>
        {props.yearStatData
          .sort((a, b) => b.watchCount - a.watchCount)
          .map(yearStat => (
            <ImageListItem key={yearStat.posterUrl}>
              <img
                style={{ overflowClipMargin: 'unset', height: 43 }}
                srcSet={yearStat.posterUrl}
                src={yearStat.posterUrl}
                alt={yearStat.showName}
              />
            </ImageListItem>
          ))}
      </ImageList>
      {/* <CardMedia
          component="img"
          image={imageUrl}
          sx={{
            height: {
              xs: 205,
              sm: 265,
            },
          }}
        /> */}
      <Grid
        container
        spacing={1}
        alignItems="center"
        justifyContent="space-between"
        sx={{
          p: 1,
        }}
      >
        <Grid
          xs={12}
          sx={{
            minHeight: {
              xs: 85,
              sm: 100,
            },
            p: 1,
            mt: {
              xs: 0,
              sm: 0,
            },
          }}
        ></Grid>
      </Grid>
    </Card>
  );
};
