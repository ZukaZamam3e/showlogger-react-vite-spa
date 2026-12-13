import { useEffect, useState } from 'react';
import {
  VinylRecord,
  createVinylRecord,
} from '../../../models/VinylRecordModel';
import { List } from '../../Common/List';
import { placements } from '../../../config/placementConfig';
import { Fab } from '@mui/material';
import AddIcon from '@mui/icons-material/Add';
import { VinylRecordCard } from './VinylRecordCard';
import { EditVinylRecord } from './EditVinylRecord';
import { vinylRecordApi } from '../../../api/vinylRecordApi';

export const VinylRecordTab = () => {
  const {
    loadVinylRecord,
    getVinylRecord,
    saveVinylRecord,
    deleteVinylRecord,
  } = vinylRecordApi();
  const [vinylRecords, setVinylRecords] = useState<VinylRecord[]>([]);
  const [vinylRecordCount, setVinylRecordCount] = useState<number>(0);
  const [hideAddButton, setHideAddButton] = useState(false);
  const [clearSearch, setClearSearch] = useState(false);
  const [editing, setEditing] = useState({
    show: false,
    editingVinylRecord: createVinylRecord(),
  });
  const take = 12;

  const load = async () => {
    const { data, count } = await loadVinylRecord(take);
    setVinylRecords(data);
    setVinylRecordCount(count);
  };

  const get = async (page: number, search: string) => {
    const { data, count } = await getVinylRecord(page, take, search);
    setVinylRecords(data);
    setVinylRecordCount(count);
  };

  const handleAddNew = () => {
    let newVinylRecord: VinylRecord = createVinylRecord();

    setEditing({ show: true, editingVinylRecord: newVinylRecord });
  };

  useEffect(() => {
    load();
  }, []);

  const handleSelectVinylRecord = (vinylRecord: VinylRecord) => {
    setEditing({ show: true, editingVinylRecord: vinylRecord });
  };

  const handleDeleteVinylRecord = async (vinylRecordId: number) => {
    setClearSearch(prev => !prev);
    const success = await deleteVinylRecord(vinylRecordId);

    if (success) {
      await get(0, '');
    }
  };

  const handleVinylRecordSave = async (vinylRecord: VinylRecord) => {
    setClearSearch(prev => !prev);
    const updatedVinylRecord = await saveVinylRecord(vinylRecord);

    if (updatedVinylRecord != null) {
      handleCancelSelectedVinylRecord();
      await get(0, '');
    }
  };

  const handleCancelSelectedVinylRecord = () => {
    setEditing({ show: false, editingVinylRecord: createVinylRecord() });
  };

  const handleToggleSearch = () => {
    setHideAddButton(prev => !prev);
  };

  const sxBody = {
    display: !editing.show ? 'initial' : 'none',
  };

  const editBook = editing.show && (
    <EditVinylRecord
      vinylRecord={editing.editingVinylRecord}
      onCancelSelectedVinylRecord={handleCancelSelectedVinylRecord}
      onVinylRecordSave={handleVinylRecordSave}
    />
  );

  const body = (
    <div style={sxBody}>
      {!hideAddButton && (
        <Fab
          sx={{
            position: 'fixed',
            bottom: placements.fab.secondIconBottom,
            right: placements.fab.right,
          }}
          color="success"
          aria-label="add"
          onClick={handleAddNew}
        >
          <AddIcon />
        </Fab>
      )}
      <List
        count={vinylRecordCount}
        onGet={get}
        clearSearch={clearSearch}
        take={take}
        onToggleSearch={handleToggleSearch}
      >
        {vinylRecords.map((vinylRecord: VinylRecord) => (
          <VinylRecordCard
            key={vinylRecord.vinylRecordId}
            vinylRecord={vinylRecord}
            onSelectVinylRecord={handleSelectVinylRecord}
            onDeleteVinylRecord={handleDeleteVinylRecord}
          />
        ))}
      </List>
    </div>
  );

  return (
    <>
      {body}
      {editBook}
    </>
  );
};
