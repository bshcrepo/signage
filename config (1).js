/* ===========================================================================
   SIGNAGE CONFIG — this is the only file you normally edit.

   Two sections:
     SCHEDULES — named sets of 31 Google Slides decks, one per day of month
     DISPLAYS  — each physical screen, and which schedule it shows

   Several displays can share one schedule. That is the normal case when the
   same menu runs in multiple buildings.
   =========================================================================== */

var SCHEDULES = {

  /* -------------------------------------------------------------------------
     Dietary menu — migrated from the Chrome Sign Builder JSON export.
     Source decks in Drive: BCCB_Dietary_Menu_1st .. BCCB_Dietary_Menu_31st
     These decks are shared with other displays; do not merge or rename them.
     ------------------------------------------------------------------------- */
  'dietary-menu': {
    label: 'BCCB Dietary Menu',
    delayMs: 10000,
    decks: [
      null,
      '2PACX-1vRamzAF_yc7iEv-UpqUFxjtlpcWsdTQtavgsXujWtdmtS9ISQJKv2k4Sgtsd5hgUJCusL5Y4Mn2AQNx', // 1st
      '2PACX-1vSGJD-QoZeqqdJZtKvGZq2LlLiy5hsVE9lHiElS6TRqKuvX7mujjuxjNraK4fMISg2fA0LzeaTa4Jc6', // 2nd
      '2PACX-1vQP2e9rP1ZMFVQO-xvKHSt6EUUZSEaL7z8tjX28Pq-vghLE3yPgN2eA4QtfF75aau0j9D6Yo-S8is-S', // 3rd
      '2PACX-1vQ3-FzIXbF-OC--EUn3EQ9LtxnOVNfaRDq9ap-AV3PQcpCfxio8L60yetHsCWe33jRUBQIFu5DvJB6g', // 4th
      '2PACX-1vRbt21AOBaqpq6coAD-FtZcFueEWM4w9C4pY_-iIRMNh2lAOqciLjPqOY5z4ZOtTuZQ4SYbthx3mBXX', // 5th
      '2PACX-1vT3ngdE1ygYzNSWkQd5YwMCEbZBQxUxFSbrpSlgM8_YMDECPMcFCHKKjCocRuYO9TlqKvU46FwodlbA', // 6th
      '2PACX-1vRve8IlJz-4gZOxmc5G_nrB-2Jt20fQII7UHg60QLdmFJ71Xa7dso-bPBo5llPboEIPSXj1uSYteMYg', // 7th
      '2PACX-1vSdy-uqiSTU_850mnU8HSlJRjYkXk13KkNaIwsMhlhyjRC7r7lEpENwLEGRi9v8oIqCVIJaiiN0QrEb', // 8th
      '2PACX-1vT1mu_HmsbwfxA_-gb4i1GeSPYQHpAdnPFZy0U327xRC2m7-RKatc0EstPNygBuNMJwRbPTSSvu1vIG', // 9th
      '2PACX-1vSOuYt72i5j8zgdMzVvc3ecx8YEd4CZf4IhFuTExwjbfL-wEgNFYEL9CMulz8GYDhq9otxQAxCIJMqs', // 10th
      '2PACX-1vTo18TAAVAxTtLbI2TM4w48vWAHFQHwtUXBRqON3lnXJbWSd2GQ5H3ExPTFMEDon3nffLIYEWRD-am7', // 11th
      '2PACX-1vSPjvMdXH1x7gd6-Yf56iOPfcZUUPOnhpd8GOSg3Y2AlUsCfT7v1FO5TXgh5SpWUU8eRAKQ1NMCFZnU', // 12th
      '2PACX-1vREFrSQDTafeug8RZAtZli9a3W4caRS3Vbjl2PH7xUDybUqIbK_18CoV1a-2pvzAdKY2cWfTCCi042a', // 13th
      '2PACX-1vSIXuF3_uyKoYV8zZqGDgzFjFYj8RSHt9jX2OIiWID-aUG_KOJnLgWIAHXYoGvEsmE0pFpj4QnTULGP', // 14th
      '2PACX-1vT0MnV2TEr4dW7RslrMtuxvE4U1ZNGTdSOEagB8Erf5M7uk_brWV-_xoiHCKZBGlRyA-nvPqj1Po4T5', // 15th
      '2PACX-1vS7tEJbKJ_ux5tD5G4E6RIRPnuMaFpfEnVxHDn_gosnUq4mW37YOB_-NoH6p1Ym7oS1ez_My8L_0spl', // 16th
      '2PACX-1vTfGmj3X9cdqI-v4WcEyU8W9HzgA5TZkcGTqR2R8gJSWGepO_iTBFP0AvkG-CEMQjqKS109UITaPSdW', // 17th
      '2PACX-1vRvWEzvo48wbJ5vY8Vqhwjd8SV9iajLsx53XmwPyhQGo8IKNcF7dIUN4zm95tEYhHtZ7IwcsJaiQQGu', // 18th
      '2PACX-1vRcpP_BmWfPhyJvGsWgOhvO9Q9N94US6U5J0-yr-OX8CupBKFPF48KzLLz1GZHSaOG26yiFbExMOUfR', // 19th
      '2PACX-1vRD6mnf41gBE7ukw-c9NPXhgfMXh1V_0HUZsyvfcOjQpOO3wmaUFmZoGJahVP9bPnZa2k4e4z9JTgnz', // 20th
      '2PACX-1vSoVGDpqYIFnBW52EwBxSSzQmVSUYeHmU-8hWuLbm4dONTNUrJjqnZEYw2T9OFZFuS7e0C4_r3F3TX_', // 21st
      '2PACX-1vSEhA2_M1Ok_y651PrBEWqr3YRlkTYdWcufKO__8xR-n7s2kCbyfiO1oRHp6J-F2zD3KnUuvdxpeDfa', // 22nd
      '2PACX-1vRbEIPVPc3tSKYdmACelUvlcF38qrjj2J1fmznm-n8L8boVyZhm4cf_yGPC7jC8spUTZR65iED0deI8', // 23rd
      '2PACX-1vRlJ4t-kpHBFqF8vpmUqobYoiFV6PI6FEGhq7rqIAlBx_V9jPX2WgGoU3A9xKdTq0cTNeF5axVjxdmW', // 24th
      '2PACX-1vSQL8ItUVDAXcYCyVOl2pyDThCzwYIUfMGEggN5Utl_3hhWopoEcksC7DH_vs_Dz8KVAQPAhPnAxaJF', // 25th
      '2PACX-1vTGUaeumb7RZ-gNIkKHCpniB6mX7OFSmBDhRDd1zvbtoClahosZJ0QrDqDnfb4PuTyg14zqpBt9iX2F', // 26th
      '2PACX-1vTnYo-REsS5v90ulzIp3KbeRoNJuUUSSpV_zri-regyUqvem3NhlDAMDXUEak5FAmhIQO6KSZ9tdxEJ', // 27th
      '2PACX-1vSGJuqw0nsfsM8iXaVkTy7a8cAbFDouX_yZDW9oGGpI6QrsQ2ArbC2YW3c5P6YZkuoqI2whmAjRvySG', // 28th
      '2PACX-1vTfFxej2gXdTTEiVqaRW9iBala-SBeMhlb1M8ukNrfAKdHEAQNVnP_I6kW5NpXKCm399DLNJYylMntK', // 29th
      '2PACX-1vS2f1kvPzgeIMxrAqJSS2PyNW6Apdr14mvxLAB4_0l6Sc2C_DPVNMz-PqJMPlh8ezXqATn_SDjN0E3u', // 30th
      '2PACX-1vQtwmZiwSSOmipHfn1O9OYZHjZsCUIV1cUuB9WmyYwTHBNRXr1EsLQZQqR1Cvda9q6FI8YJN7yHJyY4'  // 31st
    ]
  }

  /* -------------------------------------------------------------------------
     BCCB Employee Breakroom — migrated from its Sign Builder JSON export.
     Original schedule name: "Looping Slide Display".
     A single deck that runs every day, with no date rotation. Uses "static"
     rather than "decks" for that reason.
     ------------------------------------------------------------------------- */
  ,'bccb-breakroom': {
    label: 'BCCB Employee Breakroom',
    delayMs: 10000,
    static: '2PACX-1vRKwwZ76yYxzFgVRBdbd07RzpPuQj_biFqGSZpCzAxtb5Ux1z7drxQmOgN-w4waMbKIkTQsDe4qvX_J'
  }

  /* -------------------------------------------------------------------------
     BCCB Activities Schedule — migrated from its Sign Builder JSON export.
     Original schedule name: "31 Day Schedule".

     Different shape from the dietary menu. This is ONE published deck with 31
     slides inside it; each day jumps to a specific slide rather than loading a
     different file. Uses "deck" plus "slides" for that reason.

     The slide IDs came from the Sign Builder export. If someone deletes and
     recreates a slide in this deck, its ID changes and that day falls back to
     the first slide. To get a slide's ID, open it in the editor and copy the
     part of the URL after "#slide=id.".

     Also note: this one does not auto-advance. Sign Builder held a single
     static slide all day (start=false, loop=false), so "hold: true" below
     reproduces that.
     ------------------------------------------------------------------------- */
  ,'bccb-activities': {
    label: 'BCCB Activities Schedule',
    hold: true,
    deck: '2PACX-1vTd4VP8_C9NKBb5K36w4wZTfwGXw0feJ_ARf1UJSrAooNh2fYQnzqO_-X-rVJtLhjFBti__FS6ynENP',
    slides: [
      null,
      'g33d7be9ac1a_0_37',   // 1st
      'g33d7be9ac1a_0_1342', // 2nd
      'g33d7be9ac1a_0_1351', // 3rd
      'g33d7be9ac1a_0_1360', // 4th
      'g33d7be9ac1a_0_1369', // 5th
      'g33d7be9ac1a_0_1378', // 6th
      'g33d7be9ac1a_0_1387', // 7th
      'g33d7be9ac1a_0_1396', // 8th
      'g33d7be9ac1a_0_1405', // 9th
      'g33d7be9ac1a_0_1414', // 10th
      'g33d7be9ac1a_0_1423', // 11th
      'g33d7be9ac1a_0_1432', // 12th
      'g33d7be9ac1a_0_1441', // 13th
      'g33d7be9ac1a_0_1450', // 14th
      'g33d7be9ac1a_0_1459', // 15th
      'g33d7be9ac1a_0_1468', // 16th
      'g33d7be9ac1a_0_1477', // 17th
      'g33d7be9ac1a_0_1486', // 18th
      'g33d7be9ac1a_0_1495', // 19th
      'g33d7be9ac1a_0_1504', // 20th
      'g33d7be9ac1a_0_1513', // 21st
      'g33d7be9ac1a_0_1522', // 22nd
      'g33d7be9ac1a_0_1531', // 23rd
      'g33d7be9ac1a_0_1540', // 24th
      'g33d7be9ac1a_0_1549', // 25th
      'g33d7be9ac1a_0_1558', // 26th
      'g33d7be9ac1a_0_1567', // 27th
      'g33d7be9ac1a_0_1576', // 28th
      'g33d7be9ac1a_0_1585', // 29th
      'g33d7be9ac1a_0_1594', // 30th
      'g33d7be9ac1a_0_1603'  // 31st
    ]
  }

  /* -------------------------------------------------------------------------
     AVAH Employee Breakroom — migrated from its Sign Builder JSON export.
     Original schedule name: "Looping Slide Display". Single looping deck.
     ------------------------------------------------------------------------- */
  ,'avah-breakroom': {
    label: 'AVAH Employee Breakroom',
    delayMs: 10000,
    static: '2PACX-1vQpIisAppL8_y3zkg3c2ZiBwjEmDQWzDac-0L0kKaNW57aSpndF-sa5hHf_UH_0qLCZWWJYHgzI7HwQ'
  }

  /* -------------------------------------------------------------------------
     AVAB Employee Breakroom — migrated from its Sign Builder JSON export.
     Original schedule name: "Looping Slide Display". Single looping deck.
     ------------------------------------------------------------------------- */
  ,'avab-breakroom': {
    label: 'AVAB Employee Breakroom',
    delayMs: 10000,
    static: '2PACX-1vTTUdoNzTrCmeNvp8CoWczEtS5iioCfqeDMhCF_yhD3whVqms8bNBPV06ijHvR7O3OB5wY7zhdIRSmf'
  }

  /* -------------------------------------------------------------------------
     BCCH Employee Breakroom — migrated from its Sign Builder JSON export.
     Original schedule name: "Looping Slide Display". Single looping deck.
     ------------------------------------------------------------------------- */
  ,'bcch-breakroom': {
    label: 'BCCH Employee Breakroom',
    delayMs: 10000,
    static: '2PACX-1vQ60K1yIii2KL8SYDYjUlYy7qX3nsgiRpLPDwYxTsFPNMD9kWb7Fg7z8i7mtdmxi4Nlmi6Tal9ojy0U'
  }

  /* -------------------------------------------------------------------------
     AVAB Activities Schedule — migrated from its Sign Builder JSON export.
     Original schedule name: "30 Day Schedule".

     A different published deck each day, like the dietary menu, but held
     static rather than looping (start=false, loop=false in the original),
     hence "hold: true".

     Note on the original: Sign Builder could only express days 1-30 as a
     monthly repeat, so the 31st was faked with a pile of one-off entries,
     one per calendar 31st, each given an end date out in 2030. All of them
     pointed at the same deck. That deck is simply position 31 below, and the
     one-off entries are no longer needed. Several redundant day-30 one-offs
     were discarded for the same reason.

     The original also had an unused defaultUrl deck
     (2PACX-1vT7qMlJpW5fUtU9jaRn9CMqna-0gQ5mbSQSX88wLT95lJlztZqpKV85zL9ZP1kacnoCVHO0HvXy8wwI)
     that never displayed, because all 31 days were covered. Not carried over.
     ------------------------------------------------------------------------- */
  ,'avab-activities': {
    label: 'AVAB Activities Schedule',
    hold: true,
    decks: [
      null,
      '2PACX-1vQEzaPIq0tF3WtrvymgPypa6PYHTsZKr4Bf91c0v8ebsTa04SEPaAEFkzjzfd4SIYoIzrthxOZR-PPw', // 1st
      '2PACX-1vQk6R7i7M93zwRQXEFn46HIfAPDL-oXyB4RwPxnBDiCeHv-0R2tutgdKOLsSPGtXgEUwE5RP9VMWQCs', // 2nd
      '2PACX-1vQhGCr0dXeoqM-9t715DZBgbA6Wo18Vt7_crsLRmLTHyUfKHUL_Ej3EggoOkd9Ey_FrbmzB22KWw6US', // 3rd
      '2PACX-1vSpCONJy--a3H7R7XMU1_RE7UsAhFlZV0umf-oufE6g3UHXv5YDHSPyooaQose0StI71DbwQ1znvhVm', // 4th
      '2PACX-1vTY1h8AEgdh_1WpsLJTGBdAjuGq92fEEjy6Oo_02iLRJ16QjI_v-wT92oMyv7PfIZiFE32fUiQMWBZN', // 5th
      '2PACX-1vSBJO_NFtS8bXgv6S1ggozvAbO4Yo0CtwBNuUdqETaScPRqHyMqrKWb3US4G5Wl3LRYJQ92OZfzQSpC', // 6th
      '2PACX-1vRo_AUBj8T4MXlS4mShvYcI3d8FLl76OEkzrqxQrR-ZFn3BvW1c1a1AU9SLMkxKjlhuUgQup6JYP4Ae', // 7th
      '2PACX-1vR4dq-V6t3340hi1z9Rj2MaMZPzqJthYNZ4fIbWESGQjUah2E9AIHXRwYSzdg-J6qPPMAbWkiKpf-9Z', // 8th
      '2PACX-1vSbKz80zAVWFjXW9SCCxF4vaNBilJ8Ool1i-D8cvfaUInbW9i6oJBdVgYUUZSJcoH7MfNqZ9EnfaKJQ', // 9th
      '2PACX-1vQH55ScnJIyFW7KfRmHZyHKg5kJ-E_G90u56MOD3CoaIZu3BW6tuLFqJKVyjF7vyOo0EyFFjQHSdfqs', // 10th
      '2PACX-1vRJ4tL7ZOott4QCg7z6igWZb02gSBaSWNrSef1LRCsmqmzazlIdSjGhLmnTSBd-nfjI0oFN75z1re2I', // 11th
      '2PACX-1vSE6VRT_qUUq-0b1-2UPhOUxwj3yzLkKgPDRNTKUlUoIMzx-9ELLvD2dCt8EFIbumkWOWbAw-QYwRy2', // 12th
      '2PACX-1vRFxiZX8QZW-r6xICggk_wRWLyMo5qdmB1w0LbQE-AkbDIZiu9fBSaALIEz5PTPd7gfTH0PpeouhN0p', // 13th
      '2PACX-1vRWw-tRw467VBLR_TvxbejxbphdVqO_HXFCIdIbTIpE1QHqPMitnAiqB82u_nCl8cPyGo5Mp2irT8mK', // 14th
      '2PACX-1vR1u4Ry7Vr2B0aOsBtQAD6pf_5adMue84pWFFH4JoS_XZ8fz5gv8oAUozFY8jHj3rs4fYies4Seawny', // 15th
      '2PACX-1vT3PZv5hayDeFVrG_Y2XUCNL2iCF2qjEApWoqaR9GuoKbtC9Xr7gP3uUvxlURS3sR33ZAu97wATMbRl', // 16th
      '2PACX-1vSbwzU2wPWUKQWVcKmm1aGwq4Ho_cuzceylQ1ahPAMdbRqk03lsQAKqI4ViDnhmFoUtILUfai9AzTHS', // 17th
      '2PACX-1vSVrvAefkDShY9U6PCGeXwV9WsoyNOWuCriRFhTj8bNT0MFOSrdw-FVvxW7XoPnjAj4ccGPdTCG2Be_', // 18th
      '2PACX-1vR7TkTJC_Vv_QrssL0C50QwuVBU8YwWBnsC9pSt_bHTFg_KNfjvF9EgTjpP1z0GBzZvQOG11ufDgsVD', // 19th
      '2PACX-1vRYs3m5CYCpOn7OEZn4fSprGvffgrBwWv4xRPIgg2ne-djTRimo4n-wso4VHoe2vhKAQSYskGa0SNjH', // 20th
      '2PACX-1vT8RuTw0A0THhHgiBDvSBeaIVDo3gyq2D1oKbNjkHT7nMp7keRjBxC3zdeVjs5Bn1wzItQCvcgXe-LS', // 21st
      '2PACX-1vR33VgYuSx72xoPS8upna4aX8kHEHJPAuGW_NCO4zBWNXA1o6rMiLAtEI_3vJODr1wgl1eKaqQ-AKud', // 22nd
      '2PACX-1vR_7hbWjnNIzfxpsza2oEaISYFrhFRRFJ5yvbKugmqmPTol1vPOgUzIUGEW4Tfbe7i7OVNk_xhk8pXa', // 23rd
      '2PACX-1vS60RW051K7y2JpAxO9rTujp1BlHrStmstC1tSIt4vKR-YTSbdhuxftyFULKV8gTSPtd28ab8c2v7m5', // 24th
      '2PACX-1vSKKtjm6ic9wIq5vwmtYVD8oQmuLJGkra28Jdg8YM_dOvUr2aLvg0lx5jwUrLoQdMebC5eqt5We9HgR', // 25th
      '2PACX-1vTd_jiGssoM7POB_5mH4dMX6XkJocz1ZIAwn3h7ELr3HDd0nkPwR-8EOx0nPRv1hlgkXvF8Sp7oPOz1', // 26th
      '2PACX-1vQkS4y2fUHnJQjK_ijcVI2sufeZn6hNu5mjwWoSwlMX_nO-3UYiq6sz7ElWm1PoSgT5ydehqS3vcoTQ', // 27th
      '2PACX-1vQWQNe8Yv_yQlOQwyFVACuyEbympBxzTUDA2gQqkC_QtrzziBn_r0Tj1xVRYtwS75hXUKi7swoRNRGl', // 28th
      '2PACX-1vQZRPxzxxdFdWrMxqnm-PVsfUIKFOmBb7W0rE5sOi3MmDe5H5ZfKxEVM4cazforKMJ7YZZ0gw0ffxOr', // 29th
      '2PACX-1vTFkSzz7-ih3DaTRDv0P3BnfA0qWRk1TgpLaEstjrAzXlve3Qs0ENddgCjvZGZIo0pczZ9ysxT_vPDH', // 30th
      '2PACX-1vRXig2_OhcsvZh_sr5htLbOhS0-q4hieKappVax6PT_NXNm2qpy_I_BS2OvLIAUezWty3thmw_xxTCK'  // 31st
    ]
  }

  /* -------------------------------------------------------------------------
     BCCH Dietary Menu — migrated from its Sign Builder JSON export.
     Original schedule name: "31 Day Schedule".

     ONE published deck holding all 31 menus, one slide per day. Note this is a
     different structure from the BCCB Dietary Menu, which uses 31 separate
     Slides files. The two buildings' menus are unrelated and independent.

     Each day names its slide by object ID. Position-based targeting was tried
     and picked the wrong days: converting the deck from PowerPoint preserved
     the original object ids rather than renumbering them p1..p31, so position
     and id do not line up.

     Because each day names its slide explicitly, reordering slides here is
     harmless. Deleting and recreating one is not — its id changes and that
     day falls back to the 1st.

     History worth knowing: the original deck was an uploaded PowerPoint
     (.pptx) file. Google's embed viewer rendered it letterboxed and rotated
     regardless of settings. Converting it to native Google Slides via
     File > Save as Google Slides fixed it. If a future sign renders as a small
     sideways box, check the file type first.

     Held static rather than looping, matching start=false and loop=false in
     the original.
     ------------------------------------------------------------------------- */
  ,'bcch-dietary': {
    label: 'BCCH Dietary Menu',
    hold: true,
    deck: '2PACX-1vRNJsrEF-GVZo1EwH8whughknqyKQ8K5IWEiJUrUu75vVBBoXJl2n6jmAkqFTwy3cA4mLkzUrEBGcrm',
    slides: [
      null,
      'p2',                // 1st
      'g3c345d63a4e_1_0',  // 2nd
      'p3',                // 3rd
      'p4',                // 4th
      'p5',                // 5th
      'p6',                // 6th
      'p7',                // 7th
      'p8',                // 8th
      'p9',                // 9th
      'p10',               // 10th
      'p11',               // 11th
      'p12',               // 12th
      'p13',               // 13th
      'g359d1c2b438_0_4',  // 14th
      'g359d1c2b438_0_15', // 15th
      'g359d1c2b438_0_28', // 16th
      'p14',               // 17th
      'p15',               // 18th
      'p16',               // 19th
      'p17',               // 20th
      'g3f78963f3a3_0_20', // 21st
      'p18',               // 22nd
      'g3f78963f3a3_0_10', // 23rd
      'g3f78963f3a3_0_0',  // 24th
      'p19',               // 25th
      'p20',               // 26th
      'g359087df369_0_9',  // 27th
      'p22',               // 28th
      'p23',               // 29th
      'p24',               // 30th
      'p25'                // 31st
    ]
  }

  /* -------------------------------------------------------------------------
     AVAH Dietary Menu — new, built November 2026. Not migrated from Sign
     Builder; this sign did not exist before.

     THREE decks, one per meal, each with 31 slides in day order. The screen
     switches between them at the times in "from" below.

     Those times are when the BOARD CHANGES, not when food is served. Each
     meal goes up as the previous service ends, so the screen always shows
     the meal coming next rather than the one just eaten:

       AVAH service:  breakfast 7:30-9:30, lunch 11:30-13:30, dinner 16:30-18:30
       Board changes: breakfast 00:00,     lunch 09:30,       dinner 13:30

     Breakfast starting at midnight is deliberate. The last meal of the day
     otherwise carries through to the first, which would mean showing the new
     day's dinner in the small hours; this way the overnight board shows the
     breakfast that is actually coming.

     LANDSCAPE. The AVAH TV is mounted horizontally, unlike every other
     dietary screen, so these decks are 13.33 x 7.5 inches rather than
     portrait. Their content is not interchangeable with the other buildings'.

     Staff do not edit these decks directly. They submit through the "Submit a
     Menu" Google Form, and an Apps Script drops the image onto the right
     slide. That script also regenerates this block — see generateConfig() in
     it if slides are ever added or removed.

     The three decks share the same slide ids because decks 2 and 3 were made
     with File > Make a copy, which preserves them. That is harmless: it is
     the deck plus the slide together that identifies a menu.
     ------------------------------------------------------------------------- */
  ,'avah-dietary': {
    label: 'AVAH Dietary Menu',
    hold: true,
    meals: [
      { from: '00:00',   // Breakfast
        deck: '2PACX-1vR2xJt4xaFJpLwMoXfpyz3PoAwYFIcgjsZn0qwMwINXevIHmoNt_F6o_DCAr0hQkrm9ARCBD2eBcoSl',
        slides: [
          null,
          'p',                     // 1st
          'h4ef40e84ae9024d_0_5',  // 2nd
          'h4ef40e84ae9024d_0_8',  // 3rd
          'h4ef40e84ae9024d_0_11', // 4th
          'h4ef40e84ae9024d_0_14', // 5th
          'h4ef40e84ae9024d_0_17', // 6th
          'h4ef40e84ae9024d_0_20', // 7th
          'h4ef40e84ae9024d_0_23', // 8th
          'h4ef40e84ae9024d_0_26', // 9th
          'h4ef40e84ae9024d_0_29', // 10th
          'h4ef40e84ae9024d_0_32', // 11th
          'h4ef40e84ae9024d_0_35', // 12th
          'h4ef40e84ae9024d_0_38', // 13th
          'h4ef40e84ae9024d_0_41', // 14th
          'h4ef40e84ae9024d_0_44', // 15th
          'h4ef40e84ae9024d_0_47', // 16th
          'h4ef40e84ae9024d_0_50', // 17th
          'h4ef40e84ae9024d_0_53', // 18th
          'h4ef40e84ae9024d_0_56', // 19th
          'h4ef40e84ae9024d_0_59', // 20th
          'h4ef40e84ae9024d_0_62', // 21st
          'h4ef40e84ae9024d_0_65', // 22nd
          'h4ef40e84ae9024d_0_68', // 23rd
          'h4ef40e84ae9024d_0_71', // 24th
          'h4ef40e84ae9024d_0_74', // 25th
          'h4ef40e84ae9024d_0_77', // 26th
          'h4ef40e84ae9024d_0_80', // 27th
          'h4ef40e84ae9024d_0_83', // 28th
          'h4ef40e84ae9024d_0_86', // 29th
          'h4ef40e84ae9024d_0_89', // 30th
          'h4ef40e84ae9024d_0_92'  // 31st
        ] },

      { from: '09:30',   // Lunch
        deck: '2PACX-1vSwC4k-D1bWx8srhDFIjhJBHSBU342hHIVzDvMvq9fYXm4vIbNzCQgdn1dX-UkTDTXiFDh8XxwEkBU1',
        slides: [
          null,
          'p',                     // 1st
          'h4ef40e84ae9024d_0_5',  // 2nd
          'h4ef40e84ae9024d_0_8',  // 3rd
          'h4ef40e84ae9024d_0_11', // 4th
          'h4ef40e84ae9024d_0_14', // 5th
          'h4ef40e84ae9024d_0_17', // 6th
          'h4ef40e84ae9024d_0_20', // 7th
          'h4ef40e84ae9024d_0_23', // 8th
          'h4ef40e84ae9024d_0_26', // 9th
          'h4ef40e84ae9024d_0_29', // 10th
          'h4ef40e84ae9024d_0_32', // 11th
          'h4ef40e84ae9024d_0_35', // 12th
          'h4ef40e84ae9024d_0_38', // 13th
          'h4ef40e84ae9024d_0_41', // 14th
          'h4ef40e84ae9024d_0_44', // 15th
          'h4ef40e84ae9024d_0_47', // 16th
          'h4ef40e84ae9024d_0_50', // 17th
          'h4ef40e84ae9024d_0_53', // 18th
          'h4ef40e84ae9024d_0_56', // 19th
          'h4ef40e84ae9024d_0_59', // 20th
          'h4ef40e84ae9024d_0_62', // 21st
          'h4ef40e84ae9024d_0_65', // 22nd
          'h4ef40e84ae9024d_0_68', // 23rd
          'h4ef40e84ae9024d_0_71', // 24th
          'h4ef40e84ae9024d_0_74', // 25th
          'h4ef40e84ae9024d_0_77', // 26th
          'h4ef40e84ae9024d_0_80', // 27th
          'h4ef40e84ae9024d_0_83', // 28th
          'h4ef40e84ae9024d_0_86', // 29th
          'h4ef40e84ae9024d_0_89', // 30th
          'h4ef40e84ae9024d_0_92'  // 31st
        ] },

      { from: '13:30',   // Dinner
        deck: '2PACX-1vSIwRMxTSLTqMNtOX1TQ8_76dOOsvCwXVPBGK-PdVjcwvpDSHsyrB3j0vAgqTrV6WEYPJ2fqpdakfjX',
        slides: [
          null,
          'p',                     // 1st
          'h4ef40e84ae9024d_0_5',  // 2nd
          'h4ef40e84ae9024d_0_8',  // 3rd
          'h4ef40e84ae9024d_0_11', // 4th
          'h4ef40e84ae9024d_0_14', // 5th
          'h4ef40e84ae9024d_0_17', // 6th
          'h4ef40e84ae9024d_0_20', // 7th
          'h4ef40e84ae9024d_0_23', // 8th
          'h4ef40e84ae9024d_0_26', // 9th
          'h4ef40e84ae9024d_0_29', // 10th
          'h4ef40e84ae9024d_0_32', // 11th
          'h4ef40e84ae9024d_0_35', // 12th
          'h4ef40e84ae9024d_0_38', // 13th
          'h4ef40e84ae9024d_0_41', // 14th
          'h4ef40e84ae9024d_0_44', // 15th
          'h4ef40e84ae9024d_0_47', // 16th
          'h4ef40e84ae9024d_0_50', // 17th
          'h4ef40e84ae9024d_0_53', // 18th
          'h4ef40e84ae9024d_0_56', // 19th
          'h4ef40e84ae9024d_0_59', // 20th
          'h4ef40e84ae9024d_0_62', // 21st
          'h4ef40e84ae9024d_0_65', // 22nd
          'h4ef40e84ae9024d_0_68', // 23rd
          'h4ef40e84ae9024d_0_71', // 24th
          'h4ef40e84ae9024d_0_74', // 25th
          'h4ef40e84ae9024d_0_77', // 26th
          'h4ef40e84ae9024d_0_80', // 27th
          'h4ef40e84ae9024d_0_83', // 28th
          'h4ef40e84ae9024d_0_86', // 29th
          'h4ef40e84ae9024d_0_89', // 30th
          'h4ef40e84ae9024d_0_92'  // 31st
        ] }
    ]
  }

  /* -------------------------------------------------------------------------
     BCCB Dietary Menu — TEST. Added 2026-12-11.

     A trial of the AVAH three-meal model for BCCB. It is NOT on any real TV:
     only the two TEST displays at the bottom of DISPLAYS point here. The four
     BCCB dining TVs still run 'dietary-menu' above, unchanged.

     PORTRAIT. These decks are 7.5 x 13.33 in (portrait 9:16), unlike AVAH's
     landscape decks. Each slide carries a test label — meal name and a big day
     number on yellow (breakfast), green (lunch) or blue (dinner) — so you can
     see at a glance which day and meal the sign picked. Uploading a real menu
     clears the label from that slide.

     Slide IDs were read with list-slide-ids.gs. They are NOT p1..p31: days 1-2
     are g3b4abe979ec_0_* and days 3-31 are h4d6724ff115df5fb_1_*. All three
     decks share the same IDs because Lunch and Dinner were made from Breakfast
     with File > Make a copy.

     MEAL TIMES ARE TEMPORARY. 00:00 / 09:30 / 13:30 are copied from AVAH as a
     stand-in. Replace them with BCCB's own board-change times before go-live.

     Full record: signage/bccb-test-plan.md in the project.
     ------------------------------------------------------------------------- */
  ,'bccb-dietary-test': {
    label: 'BCCB Dietary Menu (TEST)',
    hold: true,
    meals: [
      { from: '00:00',   // Breakfast  (TEMPORARY time, copied from AVAH)
        deck: '2PACX-1vTGnS5982-HIueoLNpZQjAdP0F4x9qrdK0oicpoKApl-rzrkHvvXSC_8vPNHfXBMh-_nzqb5r6ObdHK',
        slides: [
          null,
          'g3b4abe979ec_0_8',       // 1st
          'g3b4abe979ec_0_25',      // 2nd
          'h4d6724ff115df5fb_1_0',  // 3rd
          'h4d6724ff115df5fb_1_3',  // 4th
          'h4d6724ff115df5fb_1_6',  // 5th
          'h4d6724ff115df5fb_1_9',  // 6th
          'h4d6724ff115df5fb_1_12', // 7th
          'h4d6724ff115df5fb_1_15', // 8th
          'h4d6724ff115df5fb_1_18', // 9th
          'h4d6724ff115df5fb_1_21', // 10th
          'h4d6724ff115df5fb_1_24', // 11th
          'h4d6724ff115df5fb_1_27', // 12th
          'h4d6724ff115df5fb_1_30', // 13th
          'h4d6724ff115df5fb_1_33', // 14th
          'h4d6724ff115df5fb_1_36', // 15th
          'h4d6724ff115df5fb_1_39', // 16th
          'h4d6724ff115df5fb_1_42', // 17th
          'h4d6724ff115df5fb_1_45', // 18th
          'h4d6724ff115df5fb_1_48', // 19th
          'h4d6724ff115df5fb_1_51', // 20th
          'h4d6724ff115df5fb_1_54', // 21st
          'h4d6724ff115df5fb_1_57', // 22nd
          'h4d6724ff115df5fb_1_60', // 23rd
          'h4d6724ff115df5fb_1_63', // 24th
          'h4d6724ff115df5fb_1_66', // 25th
          'h4d6724ff115df5fb_1_69', // 26th
          'h4d6724ff115df5fb_1_72', // 27th
          'h4d6724ff115df5fb_1_75', // 28th
          'h4d6724ff115df5fb_1_78', // 29th
          'h4d6724ff115df5fb_1_81', // 30th
          'h4d6724ff115df5fb_1_84'  // 31st
        ] },

      { from: '09:30',   // Lunch  (TEMPORARY time, copied from AVAH)
        deck: '2PACX-1vSJMXhdmQZWcbAlkMm2fFa7ByqgfQo1C9KjrlKH-DlvoKMYNap19OfZxXyTPB3XzS95PwW99ojA-mbx',
        slides: [
          null,
          'g3b4abe979ec_0_8',       // 1st
          'g3b4abe979ec_0_25',      // 2nd
          'h4d6724ff115df5fb_1_0',  // 3rd
          'h4d6724ff115df5fb_1_3',  // 4th
          'h4d6724ff115df5fb_1_6',  // 5th
          'h4d6724ff115df5fb_1_9',  // 6th
          'h4d6724ff115df5fb_1_12', // 7th
          'h4d6724ff115df5fb_1_15', // 8th
          'h4d6724ff115df5fb_1_18', // 9th
          'h4d6724ff115df5fb_1_21', // 10th
          'h4d6724ff115df5fb_1_24', // 11th
          'h4d6724ff115df5fb_1_27', // 12th
          'h4d6724ff115df5fb_1_30', // 13th
          'h4d6724ff115df5fb_1_33', // 14th
          'h4d6724ff115df5fb_1_36', // 15th
          'h4d6724ff115df5fb_1_39', // 16th
          'h4d6724ff115df5fb_1_42', // 17th
          'h4d6724ff115df5fb_1_45', // 18th
          'h4d6724ff115df5fb_1_48', // 19th
          'h4d6724ff115df5fb_1_51', // 20th
          'h4d6724ff115df5fb_1_54', // 21st
          'h4d6724ff115df5fb_1_57', // 22nd
          'h4d6724ff115df5fb_1_60', // 23rd
          'h4d6724ff115df5fb_1_63', // 24th
          'h4d6724ff115df5fb_1_66', // 25th
          'h4d6724ff115df5fb_1_69', // 26th
          'h4d6724ff115df5fb_1_72', // 27th
          'h4d6724ff115df5fb_1_75', // 28th
          'h4d6724ff115df5fb_1_78', // 29th
          'h4d6724ff115df5fb_1_81', // 30th
          'h4d6724ff115df5fb_1_84'  // 31st
        ] },

      { from: '13:30',   // Dinner  (TEMPORARY time, copied from AVAH)
        deck: '2PACX-1vS8wS6_qcjJ7TWrSs2RsTLvKtjCI2915M06T5St83fgcQLmuIZ1rMwOXLm76HJpblm-iYvpJAIHk7ln',
        slides: [
          null,
          'g3b4abe979ec_0_8',       // 1st
          'g3b4abe979ec_0_25',      // 2nd
          'h4d6724ff115df5fb_1_0',  // 3rd
          'h4d6724ff115df5fb_1_3',  // 4th
          'h4d6724ff115df5fb_1_6',  // 5th
          'h4d6724ff115df5fb_1_9',  // 6th
          'h4d6724ff115df5fb_1_12', // 7th
          'h4d6724ff115df5fb_1_15', // 8th
          'h4d6724ff115df5fb_1_18', // 9th
          'h4d6724ff115df5fb_1_21', // 10th
          'h4d6724ff115df5fb_1_24', // 11th
          'h4d6724ff115df5fb_1_27', // 12th
          'h4d6724ff115df5fb_1_30', // 13th
          'h4d6724ff115df5fb_1_33', // 14th
          'h4d6724ff115df5fb_1_36', // 15th
          'h4d6724ff115df5fb_1_39', // 16th
          'h4d6724ff115df5fb_1_42', // 17th
          'h4d6724ff115df5fb_1_45', // 18th
          'h4d6724ff115df5fb_1_48', // 19th
          'h4d6724ff115df5fb_1_51', // 20th
          'h4d6724ff115df5fb_1_54', // 21st
          'h4d6724ff115df5fb_1_57', // 22nd
          'h4d6724ff115df5fb_1_60', // 23rd
          'h4d6724ff115df5fb_1_63', // 24th
          'h4d6724ff115df5fb_1_66', // 25th
          'h4d6724ff115df5fb_1_69', // 26th
          'h4d6724ff115df5fb_1_72', // 27th
          'h4d6724ff115df5fb_1_75', // 28th
          'h4d6724ff115df5fb_1_78', // 29th
          'h4d6724ff115df5fb_1_81', // 30th
          'h4d6724ff115df5fb_1_84'  // 31st
        ] }
    ]
  }

  /* -------------------------------------------------------------------------
     To add another schedule, copy one of the blocks above and change the key,
     label, and IDs. There are three shapes, matching the three kinds of Sign
     Builder schedule you had:

     1. A different published deck each day (like the dietary menu):

  ,'example-a': {
    label: 'Example',
    delayMs: 10000,
    decks: [ null, 'PASTE_1st', 'PASTE_2nd', ... 'PASTE_31st' ]
  }

     2. One published deck, looping all day, every day (like the breakroom):

  ,'example-b': {
    label: 'Example',
    delayMs: 10000,
    static: 'PASTE_DECK_ID'
  }

     3. One published deck, a different slide each day, held static, where
        slide POSITION is the day of month (like the BCCH dietary menu).
        Preferred when the slides are in day order — nothing to maintain:

  ,'example-c': {
    label: 'Example',
    hold: true,
    deck: 'PASTE_DECK_ID',
    slideCount: 31
  }

     4. Same, but slides are NOT in day order, so each day names its slide by
        ID (like the BCCB activities schedule). Use only when necessary; slide
        IDs change if a slide is deleted and recreated:

  ,'example-d': {
    label: 'Example',
    hold: true,
    deck: 'PASTE_DECK_ID',
    slides: [ null, 'PASTE_1st', 'PASTE_2nd', ... 'PASTE_31st' ]
  }
     ------------------------------------------------------------------------- */
};


var DISPLAYS = {

  /* One entry per physical screen. The key is what goes in the kiosk URL:
       https://YOURORG.github.io/signage/?id=bccb-dietary

     "schedule" must match a key in SCHEDULES above.
     "location" is a note for you; it is never shown on screen.

     "rotate" turns the picture on screen. Omit it, or use 0, for screens
     that are already the right way up. Valid values: 0, 90, 180, 270.

       90  = quarter turn clockwise
       180 = upside down
       270 = quarter turn counter-clockwise

     If 90 comes out upside down, use 270. This is done in the page rather
     than in the Admin console, because ChromeOS removed the kiosk screen
     rotation policy along with Chrome App kiosk support. Doing it here also
     means portrait and landscape screens can share one organizational unit. */

  'bldg-a-dining':  { schedule: 'dietary-menu', rotate: 90, location: 'Building A - dining room' },
  'bldg-b-dining':  { schedule: 'dietary-menu', rotate: 90, location: 'Building B - dining room' },
  'bldg-c-dining':  { schedule: 'dietary-menu', rotate: 90, location: 'Building C - dining room' },
  'bldg-d-dining':  { schedule: 'dietary-menu', rotate: 90, location: 'Building D - dining room' },

  'bccb-breakroom': { schedule: 'bccb-breakroom', rotate: 0, location: 'BCCB - employee breakroom' },

  'bccb-activities': { schedule: 'bccb-activities', rotate: 0, location: 'BCCB - activities schedule' },

  'avah-breakroom': { schedule: 'avah-breakroom', rotate: 0, location: 'AVAH - employee breakroom' },
  'avab-breakroom': { schedule: 'avab-breakroom', rotate: 0, location: 'AVAB - employee breakroom' },
  'bcch-breakroom': { schedule: 'bcch-breakroom', rotate: 0, location: 'BCCH - employee breakroom' },
  'avab-activities': { schedule: 'avab-activities', rotate: 0, location: 'AVAB - activities schedule' },
   'bcch-dietary': { schedule: 'bcch-dietary', rotate: 0, location: 'BCCH - dietary menu' },
  'bcch-dietary-2': { schedule: 'bcch-dietary', rotate: 90, location: 'BCCH - dietary menu, second screen' },

  'avah-dietary':   { schedule: 'avah-dietary', rotate: 0, location: 'AVAH - dietary menu (landscape)' }

  /* TEST — BCCB three-meal menu. Not assigned to any kiosk. Remove both once
     BCCB goes live. Open in a browser:
       ?id=bccb-dietary-test       sideways on a normal monitor, as a portrait TV sees it
       ?id=bccb-dietary-test-desk  upright on a normal monitor, for checking by eye */
  ,'bccb-dietary-test':      { schedule: 'bccb-dietary-test', rotate: 90, location: 'TEST - BCCB dietary menu, portrait TV' }
  ,'bccb-dietary-test-desk': { schedule: 'bccb-dietary-test', rotate: 0,  location: 'TEST - BCCB dietary menu, upright on a desk monitor' }

  /* Add the remaining screens here, for example:
  ,'avab-lobby':    { schedule: 'some-schedule', rotate: 0, location: 'AVAB - main lobby' }
  */
};


// Used when a display ID is missing or unrecognized in the URL.
var DEFAULT_DISPLAY = 'bldg-a-dining';
