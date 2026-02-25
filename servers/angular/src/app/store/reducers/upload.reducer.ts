import { createReducer, on } from '@ngrx/store';
import { PptGenUploadState } from '../../models/presentation.model';
import * as PresentationActions from '../actions/presentation.actions';

export const initialUploadState: PptGenUploadState = {
    config: null,
    files: [],
};

export const pptGenUploadReducer = createReducer(
    initialUploadState,

    on(PresentationActions.setPptGenUploadState, (state, { config, files }) => ({
        ...state,
        config,
        files,
    })),
);
