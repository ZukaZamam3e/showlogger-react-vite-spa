import { Box, Fab, Paper } from '@mui/material';
import Grid from '@mui/material/Unstable_Grid2';
import { placements } from '../../../config/placementConfig';
import SaveIcon from '@mui/icons-material/Save';
import CancelIcon from '@mui/icons-material/Cancel';
import { useState } from 'react';
import { SLTextField } from '../../Common/SLTextField';
import {
  VinylRecord,
  createVinylRecord,
} from '../../../models/VinylRecordModel';
import { SLDatePicker } from '../../Common/SLDatePicker';

interface EditVinylRecordProps {
  vinylRecord: VinylRecord;
  onCancelSelectedVinylRecord: () => void;
  onVinylRecordSave: (vinylRecord: VinylRecord) => void;
}

export const EditVinylRecord = (props: EditVinylRecordProps) => {
  const [vinylRecord, setVinylRecord] = useState<VinylRecord>(
    props.vinylRecord,
  );

  const handleChange = (e: any) => {
    const updatedVinylRecord = () => {
      if (e.target.name === 'costAmt') {
        let value = parseFloat(e.target.value);

        return { ...vinylRecord, [e.target.name]: value };
      } else {
        return { ...vinylRecord, [e.target.name]: e.target.value };
      }
    };

    setVinylRecord(updatedVinylRecord());
  };

  const handleReleaseDateChange = (value: any) => {
    const updatedVinylRecord = {
      ...vinylRecord,
      ['releaseDate']: value != null ? value.toDate() : null,
    };

    setVinylRecord(updatedVinylRecord);
  };

  const handlePurchaseDateChange = (value: any) => {
    const updatedVinylRecord = {
      ...vinylRecord,
      ['purchaseDate']: value != null ? value.toDate() : null,
    };
    setVinylRecord(updatedVinylRecord);
  };

  const handleVinylRecordSave = () => {
    const saveData: VinylRecord = { ...vinylRecord };

    props.onVinylRecordSave(saveData);
  };

  return (
    <Box
      sx={{
        paddingBottom: {
          xs: '185px',
          sm: '185px',
          md: '52px',
          lg: '52px',
        },
      }}
    >
      <Paper
        sx={{
          borderStyle: 'solid',
          borderWidth: '2px',
          borderColor: 'white',
          borderRadius: 3,
          m: 2,
          padding: 3,
        }}
      >
        <Grid container spacing={3} alignItems="center">
          <Grid xs={12}>
            <SLTextField
              fullWidth
              name="artist"
              label="Artist"
              defaultValue={vinylRecord.artist}
              onChange={handleChange}
            />
          </Grid>
          <Grid xs={12}>
            <SLTextField
              fullWidth
              name="albumTitle"
              label="Album Title"
              type="text"
              value={vinylRecord.albumTitle}
              onChange={handleChange}
            />
          </Grid>
          <Grid xs={12}>
            <SLDatePicker
              label="Release Date"
              date={vinylRecord.releaseDate}
              onDateChange={handleReleaseDateChange}
            />
          </Grid>
          <Grid xs={12}>
            <SLDatePicker
              label="Purchase Date"
              date={vinylRecord.purchaseDate}
              onDateChange={handlePurchaseDateChange}
            />
          </Grid>
          <Grid xs={12}>
            <SLTextField
              fullWidth
              name="costAmt"
              label="Cost"
              type="number"
              inputProps={{ inputMode: 'numeric', pattern: '[0-9]*' }}
              value={vinylRecord.costAmt}
              onChange={handleChange}
            />
          </Grid>
          <Grid xs={12}>
            <SLTextField
              fullWidth
              name="notes"
              label="Notes"
              multiline
              defaultValue={vinylRecord.notes}
              onChange={handleChange}
            />
          </Grid>
        </Grid>
        <Fab
          sx={{
            position: 'fixed',
            bottom: placements.fab.firstIconBottom,
            right: placements.fab.right,
          }}
          color="success"
          aria-label="add"
          onClick={handleVinylRecordSave}
        >
          <SaveIcon />
        </Fab>
        <Fab
          sx={{
            position: 'fixed',
            bottom: placements.fab.secondIconBottom,
            right: placements.fab.right,
          }}
          color="error"
          aria-label="add"
          onClick={props.onCancelSelectedVinylRecord}
        >
          <CancelIcon />
        </Fab>
      </Paper>
    </Box>
  );
};
