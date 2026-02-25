import { createReducer, on } from '@ngrx/store';
import { UserConfigState } from '../../models/presentation.model';
import * as PresentationActions from '../actions/presentation.actions';

export const initialUserConfigState: UserConfigState = {
    llm_config: {},
    can_change_keys: false,
};

export const userConfigReducer = createReducer(
    initialUserConfigState,

    on(PresentationActions.setLLMConfig, (state, { config }) => ({
        ...state,
        llm_config: config,
    })),

    on(PresentationActions.setCanChangeKeys, (state, { canChange }) => ({
        ...state,
        can_change_keys: canChange,
    })),
);
