import { createAction, createFeatureSelector, createReducer, createSelector, on, props, State } from "@ngrx/store"

export interface userProfile{
        semployeeCode: String,
        employeeName: String,
        designation: String,
        department: String,
        username: String,
        password: String
}
export const initialstate:ReadonlyArray<userProfile>| {}={}

export const login_action = createAction('login_success',props<{user:any}>())

export const profilereducer = createReducer(
    initialstate,
  on(login_action, (state, { user }) => ({ ...user })),
);

export const selectUser_ProfileState = createFeatureSelector<userProfile>('userProfile');
export const selectUser  = createSelector(
  selectUser_ProfileState,
  (state) => state
);