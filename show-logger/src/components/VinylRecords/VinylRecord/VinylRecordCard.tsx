import { Card, Stack, Typography } from '@mui/material';
import { VinylRecord, formatter } from '../../../models/VinylRecordModel';
import { SLIconButton } from '../../Common/SLIconButton';
import DeleteIcon from '@mui/icons-material/Delete';
import EditIcon from '@mui/icons-material/Edit';
import Grid from '@mui/material/Unstable_Grid2';

interface VinylRecordCardProps {
  vinylRecord: VinylRecord;
  onSelectVinylRecord: (vinylRecord: VinylRecord) => void;
  onDeleteVinylRecord: (vinylRecordId: number) => void;
}

export const VinylRecordCard = (props: VinylRecordCardProps) => {
  return (
    <>
      <Card
        sx={{
          display: 'flex',
          flexDirection: 'column',
        }}
      >
        <Grid
          container
          spacing={1}
          alignItems="center"
          justifyContent="space-between"
          sx={{
            p: 1,
            minHeight: {
              sm: 200,
            },
          }}
        >
          <Grid
            xs={6}
            sm={12}
            sx={{
              p: 1,
              mt: {
                xs: 0,
                sm: 0,
              },
            }}
          >
            <Typography variant="body2" color="text.primary">
              {props.vinylRecord.artist}
            </Typography>
            <Typography variant="body2" color="text.primary">
              {props.vinylRecord.albumTitle}
            </Typography>
            <Typography variant="body2" color="text.primary">
              {props.vinylRecord.releaseDate && (
                <>
                  Release Date:{' '}
                  {new Date(props.vinylRecord.releaseDate).toLocaleDateString()}
                </>
              )}
            </Typography>
            <Typography variant="body2" color="text.primary">
              {props.vinylRecord.purchaseDate && (
                <>
                  Purchase Date:{' '}
                  {new Date(
                    props.vinylRecord.purchaseDate,
                  ).toLocaleDateString()}
                </>
              )}
            </Typography>
            <Typography variant="body2" color="text.r">
              {props.vinylRecord.costAmt &&
                formatter.format(props.vinylRecord.costAmt)}
            </Typography>
          </Grid>
          <Grid xs={6} sm={12}>
            <Stack direction="column" spacing={2}>
              <Stack
                direction="row"
                spacing={1}
                sx={{ justifyContent: 'center' }}
              >
                <SLIconButton
                  aria-label="Edit"
                  onClick={() => {
                    props.onSelectVinylRecord(props.vinylRecord);
                  }}
                >
                  <EditIcon style={{ color: 'cornflowerblue' }} />
                </SLIconButton>
                <SLIconButton
                  aria-label="Delete"
                  onClick={() => {
                    props.onDeleteVinylRecord(props.vinylRecord.vinylRecordId);
                  }}
                >
                  <DeleteIcon style={{ color: 'red' }} />
                </SLIconButton>
              </Stack>
            </Stack>
          </Grid>
        </Grid>
      </Card>
    </>
  );
};
