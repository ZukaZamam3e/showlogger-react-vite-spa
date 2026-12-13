import { useFetch } from '../hooks/useFetchOAProjectsAPI';
import { protectedResources } from '../config/apiConfig';
import { VinylRecord, createVinylRecord } from '../models/VinylRecordModel';

export const vinylRecordApi = () => {
  const { getData, postData } = useFetch();

  const loadVinylRecord = async (take: number) => {
    let data: VinylRecord[] = [];
    let count: number = 0;

    await getData(
      `${protectedResources.oaprojectsApi.vinylRecordEndpoint}/load?take=${take}`,
    ).then(json => {
      if (json.errors.length == 0) {
        data = json.model.vinylRecords;
        count = json.model.count;
      }
    });

    return {
      data,
      count,
    };
  };

  const getVinylRecord = async (page: number, take: number, search: string) => {
    let data: VinylRecord[] = [];
    let count: number = 0;
    const offset = page * take;

    await getData(
      `${protectedResources.oaprojectsApi.vinylRecordEndpoint}/get?offset=${offset}&take=${take}&search=${search}`,
    ).then(json => {
      if (json.errors.length == 0) {
        data = json.model.vinylRecords;
        count = json.model.count;
      }
    });

    return {
      data,
      count,
    };
  };

  const saveVinylRecord = async (vinylRecord: VinylRecord) => {
    let data: VinylRecord | null = null;
    await postData(
      `${protectedResources.oaprojectsApi.vinylRecordEndpoint}/save`,
      vinylRecord,
    ).then(async json => {
      if (json.errors.length == 0) {
        data = json.model;
      }
    });
    return data;
  };

  const deleteVinylRecord = async (vinylRecordId: number) => {
    let success: boolean = false;
    await postData(
      `${protectedResources.oaprojectsApi.vinylRecordEndpoint}/delete`,
      {
        vinylRecordId: vinylRecordId,
      },
    ).then(async json => {
      if (json.errors.length == 0) {
        success = true;
      }
    });

    return success;
  };

  return {
    loadVinylRecord,
    getVinylRecord,
    saveVinylRecord,
    deleteVinylRecord,
  };
};
