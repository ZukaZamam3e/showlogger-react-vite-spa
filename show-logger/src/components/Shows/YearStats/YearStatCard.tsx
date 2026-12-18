import { YearStatModel } from '../../../models/YearStatModel';
import {
  Button,
  Card,
  CardContent,
  CardHeader,
  CardMedia,
  Stack,
  Tooltip,
  Typography,
  CircularProgress,
} from '@mui/material';
import Slider from 'react-slick';
import { formatter } from '../../../models/ShowModel';
import nia_landscape from './../../../assets/nia_landscape.png';
import ContentCopyIcon from '@mui/icons-material/ContentCopy';
import { useState } from 'react';
import { statApi } from '../../../api/statApi';
import 'slick-carousel/slick/slick.css';
import 'slick-carousel/slick/slick-theme.css';

interface YearStatCardProps {
  yearStat: YearStatModel;
  yearStatData?: any[];
  onSelect: (yearStat: YearStatModel) => void;
}

export const YearStatCard = (props: YearStatCardProps) => {
  const [isExporting, setIsExporting] = useState(false);
  const [copyMessage, setCopyMessage] = useState('Copy as PNG');
  const { exportYearStatAsPng } = statApi();

  const handleCopyAsPng = async () => {
    if (!props.yearStatData) return;

    setIsExporting(true);
    setCopyMessage('Exporting...');

    try {
      const pngBlob = await exportYearStatAsPng(
        `${props.yearStat.year} - ${props.yearStat.name}`,
        props.yearStat,
        Array.from(props.yearStatData),
      );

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

      try {
        const pngBlob = await exportYearStatAsPng(
          `${props.yearStat.year} - ${props.yearStat.name}`,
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
  const missingTvCnt =
    props.yearStat.tvNotTrackedCnt > 0 ? (
      <> ({props.yearStat.tvNotTrackedCnt})</>
    ) : (
      <></>
    );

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

  const missingMovieCnt =
    props.yearStat.moviesNotTrackedCnt > 0 ? (
      <> ({props.yearStat.moviesNotTrackedCnt})</>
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

  const missingAmcCnt =
    props.yearStat.amcNotTrackedCnt > 0 ? (
      <> ({props.yearStat.amcNotTrackedCnt})</>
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

  const totalSpent =
    props.yearStat.aListMembership > 0 ||
    props.yearStat.aListTickets > 0 ||
    props.yearStat.amcPurchases > 0 ? (
      <>
        <Typography variant="body2" color="text.primary">
          <>
            <Tooltip title="A List Tickets" arrow>
              <span>{formatter.format(props.yearStat.aListTickets)}</span>
            </Tooltip>
            {' | '}
          </>
          <>
            <Tooltip title="A List Membership" arrow>
              <span>{formatter.format(props.yearStat.aListMembership)}</span>
            </Tooltip>
            {' | '}
          </>
          <>
            <Tooltip title="A List Savings" arrow>
              <span>
                {formatter.format(
                  props.yearStat.aListTickets - props.yearStat.aListMembership,
                )}
              </span>
            </Tooltip>
          </>
        </Typography>
        <Typography variant="body2" color="text.primary">
          <Tooltip title="AMC Purchases" arrow>
            <span>{formatter.format(props.yearStat.amcPurchases)}</span>
          </Tooltip>
          {props.yearStat.amcPopcornPass > 0 && (
            <>
              {` | `}
              <Tooltip title="AMC Popcorn Pass Savings" arrow>
                <span>
                  {formatter.format(props.yearStat.amcPopcornPassSavings)}
                </span>
              </Tooltip>
            </>
          )}
        </Typography>
      </>
    ) : (
      <></>
    );

  const backdrops: any = props.yearStat.data.map(d => {
    if (d.infoBackdropUrl == '' || d.infoBackdropUrl == null) {
      d.infoBackdropUrl = nia_landscape;
    }

    return d;
  });

  const sliderSettings = {
    arrows: true,
    infinite: backdrops.length > 1,
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: true,
    speed: 2000,
    autoplaySpeed: 5000,
    cssEase: 'linear',
  };

  return (
    <Card
      sx={{
        display: 'flex',
        flexDirection: 'column',
        minHeight: {
          xs: 0,
          sm: 280,
        },
      }}
    >
      <div style={{ maxHeight: 315 }}>
        <Slider {...sliderSettings}>
          {backdrops.map((b: any) => (
            <>
              <strong
                style={{
                  height: 24,
                  maxHeight: 24,
                  fontSize: b.showName.length > 33 ? 10 : 16,
                }}
              >
                {b.showName}
              </strong>
              <CardMedia
                key={b}
                component="img"
                image={b.infoBackdropUrl}
                sx={{
                  height: {
                    xs: 205,
                    sm: 265,
                  },
                  maxHeight: {
                    xs: 205,
                    sm: 265,
                  },
                }}
              />
              <div
                style={{
                  height: 24,
                  maxHeight: 24,
                  fontSize: 14,
                }}
              >
                {b.totalRuntimeZ}
                {b.totalRuntimeZ != '' && b.showTypeId == 1000 && <> - </>}
                {b.showTypeId == 1000 && <>{b.watchCount} episodes</>}
              </div>
            </>
          ))}
        </Slider>
      </div>
      <CardHeader
        title={props.yearStat.name}
        subheader={props.yearStat.year}
        subheaderTypographyProps={{ color: 'text.primary' }}
        sx={{ pb: 0 }}
      />
      <CardContent
        sx={{
          minHeight: {
            xs: 0,
            sm: 205,
          },
          pt: 1,
        }}
      >
        <Typography variant="body2" color="text.primary">
          TV: {props.yearStat.tvCnt}
          {missingTvCnt}
          {seasonsWatched}
        </Typography>
        {tvTime}
        <Typography variant="body2" color="text.primary">
          Movie: {props.yearStat.moviesCnt}
          {missingMovieCnt}
        </Typography>
        {movieTime}
        <Typography variant="body2" color="text.primary">
          AMC: {props.yearStat.amcCnt}
          {missingAmcCnt}
        </Typography>
        {amcTime}
        {totalSpent}
      </CardContent>
      <Stack direction="column" spacing={2} sx={{ p: 2 }}>
        <Stack direction="column" spacing={1} sx={{ justifyContent: 'center' }}>
          <Button
            variant="outlined"
            onClick={() => {
              props.onSelect(props.yearStat);
            }}
          >
            See More
          </Button>
          {props.yearStatData && (
            <Tooltip title={copyMessage}>
              <Button
                variant="outlined"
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
          )}
        </Stack>
      </Stack>
    </Card>
  );
};
