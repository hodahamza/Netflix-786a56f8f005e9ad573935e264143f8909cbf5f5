import { Setting } from './modules/setting/setting';
import { Routes } from '@angular/router';

// Auth
import { Login } from './modules/Auth/login/login';
import { LoginWithPassword } from './modules/Auth/login/login-with-password/login-with-password';
import { LoginWithCode } from './modules/Auth/login/login-with-code/login-with-code';
import { OTP } from './modules/Auth/login/otp/otp';

import { LandingPage } from './modules/Auth/landing-page/landing-page';
import { SignIn } from './modules/Auth/sign-up/sign-up.component';
import { ConfirmplanComponent } from './modules/Auth/sign-up/confirm-plan/confirmplan.component';
import { ConfirmActivationComponent } from './modules/Auth/sign-up/confirm-activation/confirmActivation.component';
import { CheckemailComponent } from './modules/Auth/sign-up/check-email/checkemail.component';
import { CreatepasswordComponent } from './modules/Auth/sign-up/create-password/createpassword.component';
import { ChooseplanComponent } from './modules/Auth/sign-up/choose-plan/chooseplan.component';
import { Choosepayment } from './modules/Auth/sign-up/choose-payment/choosepayment.component';
import { CardpaymentComponent } from './modules/Auth/sign-up/card-payment/cardpayment.component';
import { CashpaymentComponent } from './modules/Auth/sign-up/cash-payment/cashpayment.component';

// lauout
import { Layout } from './modules/browse/components/layout/layout';
import { Home } from './modules/browse/components/home/home';
import { Shows } from './modules/browse/components/shows/shows';
import { Movies } from './modules/browse/components/movies/movies';
import { MediaPlay } from './modules/browse/components/layout/components/media-play/media-play';
import { Swipper } from './modules/browse/components/movie/swipper/swipper';
import { NewPopular } from './modules/browse/components/layout/components/new-popular/new-popular';
import { LanguageBrowse } from './modules/browse/components/layout/components/browse-by-languages/browse-by-languages';

// Profile
import { ChooseProfile } from './modules/profile/choose-profile/choose-profile';

// Admin
import { AdminComponent } from './modules/Admin/admin-component/admin-component';
import { MovieList } from './modules/Admin/admin-component/movie-list/movie-list';
import { MovieForm } from './modules/Admin/admin-component/movie-form/movie-form';
import { TvShowList } from './modules/Admin/admin-component/tv-show-list/tv-show-list';
import { TvShowForm } from './modules/Admin/admin-component/tv-show-form/tv-show-form';
import { GenreList } from './modules/Admin/admin-component/genre-list/genre-list';
import { CastList } from './modules/Admin/admin-component/cast-list/cast-list';
import { SeasonList } from './modules/Admin/admin-component/season-list/season-list';
import { EpisodeList } from './modules/Admin/admin-component/episode-list/episode-list';
import { UserList } from './modules/Admin/admin-component/user-list/user-list';
import { UserForm } from './modules/Admin/admin-component/user-form/user-form';
import { Overview } from './modules/setting/overview/overview';
import { Membership } from './modules/setting/membership/membership';
import { Security } from './modules/setting/security/security';
import { MyList } from './modules/browse/components/my-list/my-list';
import { Search } from './modules/browse/components/layout/components/search/search';

import { Profiles } from './modules/setting/profiles/profiles';
import { PaymentMethod } from './modules/setting/overview/payment-method/payment-method';
import { UpdatePassword } from './modules/setting/shared/update-password/update-password';
import { TransferProfile } from './modules/setting/profiles/transfer-profile/transfer-profile';
import { ConfirmTransferProfile } from './modules/setting/profiles/confirm-transfer-profile/confirm-transfer-profile';
import { PaymentHistory } from './modules/setting/membership/payment-history/payment-history';
import { PersonalInfo } from './modules/setting/security/personal-info/personal-info';
import { FeatureTesting } from './modules/setting/security/feature-testing/feature-testing';
import {  profileSetting } from './modules/setting/profiles/setting/setting';
import { Languages } from './modules/setting/profiles/setting/languages/languages';
import { Subtitle } from './modules/setting/profiles/setting/subtitle/subtitle';
import { Playback } from './modules/setting/profiles/setting/playback/playback';
import { Notification } from './modules/setting/profiles/setting/notification/notification';
import { ViewActivity } from './modules/setting/profiles/setting/view-activity/view-activity';
import { Privacy } from './modules/setting/profiles/setting/privacy/privacy';
import { ForgetPassword } from './modules/shared/forget-password/forget-password';
import { ResetPassword } from './modules/shared/reset-password/reset-password';
// import { ProfileLock } from './modules/setting/profiles/setting/profile-lock/profile-lock';
import { CreateProfileLock } from './modules/setting/profiles/setting/create-profile-lock/create-profile-lock';
import { ProfileLock } from './modules/setting/profiles/setting/profile-lock/profile-lock';
import { EditProfileLock } from './modules/setting/profiles/setting/edit-profile-lock/edit-profile-lock';
import { VerifyLockedProfile } from './modules/shared/verify-locked-profile/verify-locked-profile';

export const routes: Routes = [
  // Landing
  { path: '', component: LandingPage },

  // Login
  {
    path: 'login',
    component: Login,
    children: [
      { path: '', redirectTo: 'login-password', pathMatch: 'full' },
      { path: 'login-password', component: LoginWithPassword },
      { path: 'login-code', component: LoginWithCode },
      { path: 'otp', component: OTP },
    ],
  },
  {
    path: 'signup',
    component: SignIn,
    children: [
      { path: 'confirm-activation', component: ConfirmActivationComponent },
      { path: 'check-email', component: CheckemailComponent },
      { path: 'create-password', component: CreatepasswordComponent },
      { path: 'choose-plan', component: ChooseplanComponent },
      { path: 'confirm-plan', component: ConfirmplanComponent },
      { path: 'choose-payment', component: Choosepayment },
      { path: 'card-payment', component: CardpaymentComponent },
      { path: 'cash-payment', component: CashpaymentComponent },
    ],
  },
  { path: 'confirm-plan', component: ConfirmplanComponent },

  { path: 'media-play', component: MediaPlay },

  {
    path: 'layout',
    component: Layout,
    children: [
      { path: '', redirectTo: 'home', pathMatch: 'full' },

      { path: 'home', component: Home },
      { path: 'tvshows', component: Shows },
      { path: 'movies', component: Movies },
      { path: 'newPopular', component: NewPopular },
      { path: 'search', component: Search },

      { path: 'mylist', component: MyList },
      { path: 'browseByLanguage', component: LanguageBrowse },
    ],
  },
 

  // Profile
  { path: 'profile', component: ChooseProfile },

   {path:'ayhaga' , component:ProfileLock , },
  // Admin
  {
    path: 'admin',
    component: AdminComponent,
    children: [
      {
        path: 'movies',
        children: [
          { path: '', component: MovieList },
          { path: 'add', component: MovieForm },
          { path: 'edit/:id', component: MovieForm },
        ],
      },
      {
        path: 'tv-shows',
        children: [
          { path: '', component: TvShowList },
          { path: ':id/seasons', component: SeasonList },
          { path: ':id/seasons/:seasonId/episodes', component: EpisodeList },
          { path: 'add', component: TvShowForm },
          { path: 'edit/:id', component: TvShowForm },
        ],
      },
      {
        path: 'genres',
        children: [{ path: '', component: GenreList }],
      },
      {
        path: 'cast',
        children: [{ path: '', component: CastList }],
      },
      {
        path: 'users',
        children: [
          { path: '', component: UserList },
          { path: 'add', component: UserForm },
          { path: 'edit/:id', component: UserForm },
        ],
      },

      { path: '', redirectTo: 'movies', pathMatch: 'full' },
    ],
  },
  {
    path: 'settings',
    component: Setting,
    children: [
      { path: '', redirectTo: 'overview', pathMatch: 'full' },
      { path: 'overview', component: Overview, pathMatch: 'full' },
      { path: 'membership', component: Membership, pathMatch: 'full' },
      { path: 'security', component: Security, pathMatch: 'full' },
      { path: 'profiles', component: Profiles, pathMatch: 'full' },
    ],
  },
  { path: 'transferProfile', component: TransferProfile },
  { path: 'confirmtransfer', component: ConfirmTransferProfile },
  {
    path: 'paymet-mehtod',
    component: PaymentMethod,
  },
  { path: 'update-password', component: UpdatePassword },
  { path: 'forget-password', component: ForgetPassword },
  { path: 'reset-password', component: ResetPassword },


  { path: 'profile-settings',component: profileSetting},
    // {path:'ayhaga' , component:ProfileLock },
    {path:'profile-lock' , component:ProfileLock},
    {path:'editProfile-lock' , component:EditProfileLock},
    { path: 'payment-history', component: PaymentHistory },
    { path: 'personal-info', component: PersonalInfo },
    { path: 'feature-testing', component: FeatureTesting },
    { path: 'languages', component: Languages },
    { path: 'subtitle', component: Subtitle },
    { path: 'playback', component: Playback },
    { path: 'notification-setting', component: Notification },
    { path: 'viewing-activity', component: ViewActivity },
    { path: 'privacy-setting', component: Privacy },
    {path:'confirm-lock' , component:CreateProfileLock},
    {path:'verifyLockedProfile' , component:VerifyLockedProfile}
  // Not Found (اختياري)
  // { path: '**', component: NotFoundComponent },
];
