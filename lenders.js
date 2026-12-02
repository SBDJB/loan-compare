// Lender data for compare.html. Every figure is copied from the lender's own public
// website on the date in LENDERS_CHECKED. Lenders change their terms: re-check each
// entry against its url and update the date whenever you edit this file.
//
// Loan Compare is not affiliated with any of these lenders, and the urls are plain
// links with no tracking. Do not add a lender whose top APR is 36% or more.
//
// Each lender's name is shown on a coloured label in our own palette. That label is not
// the lender's logo: do not use lender logos without permission.
//
// Fields: minAmount/maxAmount in dollars (null = not published on the page we checked);
// terms is either {min, max} in months or a list of the specific terms offered.
window.LENDERS_CHECKED = "December 1, 2026";

window.LENDERS = [
  {
    name: "Happen Bank",
    url: "https://www.happen.com/personal-loan",
    minApr: 5.96, maxApr: 35.99,
    minAmount: 1000, maxAmount: 75000,
    terms: { min: 24, max: 84 },
    fee: "Origination fee usually 0% to 8%",
    note: "The lowest rates are for borrowers with excellent credit."
  },
  {
    name: "Upstart",
    url: "https://www.upstart.com/personal-loans",
    minApr: 6.1, maxApr: 35.99,
    minAmount: 1000, maxAmount: 75000,
    terms: [36, 60],
    fee: "An origination fee may apply",
    note: "Rates vary by state. Higher minimum amounts in GA, HI and MA."
  },
  {
    name: "Best Egg",
    url: "https://www.bestegg.com/personal-loans/",
    minApr: 6.99, maxApr: 35.99,
    minAmount: 2000, maxAmount: 50000,
    terms: { min: 36, max: 60 },
    fee: "Origination fee 0.99% to 9.99%, at least 4.99% on terms of 4 years or more",
    note: "Higher minimum amounts in MA, OH and GA."
  },
  {
    name: "Discover",
    url: "https://www.discover.com/personal-loans/",
    minApr: 6.99, maxApr: 24.99,
    minAmount: 2500, maxAmount: 40000,
    terms: { min: 36, max: 84 },
    fee: "No fees",
    note: "Minimum annual income $25,000."
  },
  {
    name: "SoFi",
    url: "https://www.sofi.com/personal-loans/",
    minApr: 6.49, maxApr: 35.49,
    minAmount: 5000, maxAmount: 100000,
    terms: { min: 24, max: 84 },
    fee: "Origination fee 0% to 7%, or no fee if you choose that option",
    note: "Rates shown include 0.25% autopay and 0.25% member discounts."
  },
  {
    name: "Upgrade",
    url: "https://www.upgrade.com/personal-loans/",
    minApr: 7.74, maxApr: 35.99,
    minAmount: 1000, maxAmount: 50000,
    terms: { min: 24, max: 84 },
    fee: "Origination fee 1.85% to 9.99%",
    note: "Lowest rates require autopay and paying off some existing debt directly."
  }
];
