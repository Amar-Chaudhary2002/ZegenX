// App screens shown on the home page.
//
// Cropped from src/assets/case-study to leave out names, balances, client
// figures and contact details. Keep it that way when adding more. Every file is
// 540 x 850 and ends at a gap in the layout, so no card or line is cut through.

import redeemflyGames from "../assets/home/redeemfly-games.webp?responsive";
import vahanSetuMenu from "../assets/home/vahan-setu-menu.webp?responsive";
import vnkHome from "../assets/home/vnk-home.webp?responsive";

export const headlineScreens = [
  {
    name: "RedeemFly",
    src: redeemflyGames,
    alt: "RedeemFly games list with Fruit Slice, Tic-Tac-Toe and Balloon Pop",
  },
  {
    name: "VNK",
    src: vnkHome,
    alt: "VNK shop home screen with All, Men, Women and Kids categories",
  },
  {
    name: "Vahan Setu",
    src: vahanSetuMenu,
    alt: "Vahan Setu menu with Vehicles, Expenses, Taxes, Documents and Tanker Reports",
  },
];
