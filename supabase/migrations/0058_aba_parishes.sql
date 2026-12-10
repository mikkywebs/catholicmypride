-- 0058: the Diocese of Aba (Owerri Province) with its 79 parishes and 4 chaplaincies/mass
-- centres. Source: the diocesan directory (catholicdioceseofaba.org/allparishes), 10 Dec 2026.
-- The page does not group parishes into deaneries, so none is set here. Needs the Diocese of
-- Aba in Admin › Dioceses (the "Add Nigeria's dioceses" button). Safe to run more than once.

update public.dioceses set
  cathedral = coalesce(cathedral, 'Christ the King Cathedral, Aba'),
  address = coalesce(address, 'Diocesan Secretariat, P.O. Box 250, Aba, Abia State')
where country = 'Nigeria' and lower(name) = 'aba';

insert into public.churches (diocese_id, country, diocese, name, address, kind, slug, status)
select d.id, 'Nigeria', d.name, v.name, v.address, v.kind,
       coalesce(nullif(trim(both '-' from regexp_replace(regexp_replace(lower(v.name), '[''’]', '', 'g'), '[^a-z0-9]+', '-', 'g')), ''), 'parish'),
       'published'
from (values
  ($cmp$Blessed Tansi Chapel$cmp$, $cmp$World Bank, Aba, Abia State$cmp$, 'parish'),
  ($cmp$Christ the King Cathedral$cmp$, $cmp$P.O. Box 250, Aba, Abia State$cmp$, 'parish'),
  ($cmp$Church of Good Shepherd, Umumba$cmp$, $cmp$Umumba Village, off Umuagbai, Aba, Abia State$cmp$, 'parish'),
  ($cmp$Church of Divine Mercy$cmp$, $cmp$Ibadan Street, Aba, Abia State$cmp$, 'parish'),
  ($cmp$Church of Holy Spirit, Alaukwu$cmp$, $cmp$Osisioma LGA, Abia State$cmp$, 'parish'),
  ($cmp$Church of the Holy Spirit, Umuogo$cmp$, null, 'parish'),
  ($cmp$Corpus Christi Church$cmp$, $cmp$D.D Estate, P.O. Box 5497, Aba, Abia State$cmp$, 'parish'),
  ($cmp$Holy Cross, Umuocham$cmp$, $cmp$P.O. Box 6573, Aba, Abia State$cmp$, 'parish'),
  ($cmp$Holy Family, Amiri$cmp$, $cmp$Amiri, Abia State$cmp$, 'parish'),
  ($cmp$Holy Trinity, Egbelu Umuosi-Nteje$cmp$, $cmp$Taste Road, Aba, Abia State$cmp$, 'parish'),
  ($cmp$Holy Trinity, Obuzor$cmp$, $cmp$P.O. Box 416, Aba, Abia State$cmp$, 'parish'),
  ($cmp$Immaculate Conception$cmp$, $cmp$Ovom Street, Ogbor-Hill, Aba, Abia State$cmp$, 'parish'),
  ($cmp$Our Lady of Fatima, Umuagbai$cmp$, $cmp$P.O. Box 507, Aba, Abia State$cmp$, 'parish'),
  ($cmp$Our Lady of Lourdes$cmp$, $cmp$P.O. Box 507, Aba, Abia State$cmp$, 'parish'),
  ($cmp$Our Lady of Perpetual Help, Okiyi$cmp$, $cmp$Okiyi, Abia State$cmp$, 'parish'),
  ($cmp$Our Lady of Ransom, Asa Umuakwa$cmp$, $cmp$Asa Umuakwa, Abia State$cmp$, 'parish'),
  ($cmp$Our Lady Queen of Nigeria$cmp$, $cmp$Eziama, Abia State$cmp$, 'parish'),
  ($cmp$Our Lady Queen of Peace, Egbelu Oyigbo$cmp$, $cmp$Egbelu Oyigbo, Rivers State$cmp$, 'parish'),
  ($cmp$Our Lady Queen of Peace, Ezenwagbara$cmp$, $cmp$Ezenwagbara, Abia State$cmp$, 'parish'),
  ($cmp$Queen of the Most Holy Rosary$cmp$, $cmp$Nwala Street, Aba, Abia State$cmp$, 'parish'),
  ($cmp$Regina Caeli, Obehie Asa$cmp$, $cmp$P.O. Box 20, Obehie, Asa, Abia State$cmp$, 'parish'),
  ($cmp$Regina Pacis, Amaudara$cmp$, $cmp$P.O. Box 67, Owerrinta, Abia State$cmp$, 'parish'),
  ($cmp$Sacred Heart, Nvosi$cmp$, $cmp$Nvosi, Abia State$cmp$, 'parish'),
  ($cmp$Sacred Heart, Ugwumba Estate$cmp$, $cmp$Owerri-Aba Road, Abia State$cmp$, 'parish'),
  ($cmp$Sacred Heart, Umuogo$cmp$, $cmp$Umuogo, Abia State$cmp$, 'parish'),
  ($cmp$SS Vincent and Valentine$cmp$, $cmp$Nkoro Street, Aba, Abia State$cmp$, 'parish'),
  ($cmp$SS. Anthony and Jude, Umungasi$cmp$, $cmp$P.O. Box 3252, Aba, Abia State$cmp$, 'parish'),
  ($cmp$SS. Peter & Paul, Mbutu Ngwa$cmp$, $cmp$Mbutu Ngwa, Abia State$cmp$, 'parish'),
  ($cmp$St Agatha, Umuarakpa Arongwa$cmp$, $cmp$Umuarakpa Arongwa, Abia State$cmp$, 'parish'),
  ($cmp$St Anthony of Padua, Umueze$cmp$, $cmp$Abayi, Osisioma, Abia State$cmp$, 'parish'),
  ($cmp$St Augustine, Ovom 1$cmp$, $cmp$Ovom I, Aba, Abia State$cmp$, 'parish'),
  ($cmp$St Benedict, Alaoji$cmp$, $cmp$Alaoji, Abia State$cmp$, 'parish'),
  ($cmp$St Catherine, Umuikpo$cmp$, $cmp$Umuikpo, Abia State$cmp$, 'parish'),
  ($cmp$St Dominic, Iwuoma Estate$cmp$, $cmp$Oyigbo, Rivers State$cmp$, 'parish'),
  ($cmp$St Francis of Assisi$cmp$, $cmp$Aba-Owerri Road, Abia State$cmp$, 'parish'),
  ($cmp$St Gabriel, Asa-Amoka$cmp$, $cmp$Asa-Amoka, Abia State$cmp$, 'parish'),
  ($cmp$St John the Baptist, Imo River$cmp$, $cmp$Imo River, Rivers State$cmp$, 'parish'),
  ($cmp$St Kevin, Lilu Street$cmp$, $cmp$Lilu Street, Aba, Abia State$cmp$, 'parish'),
  ($cmp$St Lawrence, Ariaria$cmp$, $cmp$Umuode, Aba, Abia State$cmp$, 'parish'),
  ($cmp$St Luke's, Umuokea$cmp$, $cmp$Ogbor Hill, Aba, Abia State$cmp$, 'parish'),
  ($cmp$St Mary's, Kom Kom$cmp$, $cmp$Afam Road, Oyigbo, Rivers State$cmp$, 'parish'),
  ($cmp$St Mary's, Mgboko Umuete$cmp$, $cmp$Umuete, Abia State$cmp$, 'parish'),
  ($cmp$St Mary's, Umuojima Mbutu Ngwa$cmp$, $cmp$Isiala Ngwa South, Abia State$cmp$, 'parish'),
  ($cmp$St Michael, Ndiakata$cmp$, $cmp$Ndiakata, Abia State$cmp$, 'parish'),
  ($cmp$St Monica, Mbano Camp$cmp$, $cmp$Mbano Camp, Abia State$cmp$, 'parish'),
  ($cmp$St Norbert, Obuda$cmp$, $cmp$Obuda, Abia State$cmp$, 'parish'),
  ($cmp$St Paul, Umuezu Nvosi$cmp$, $cmp$Isiala Ngwa, Abia State$cmp$, 'parish'),
  ($cmp$St Paul's, Isiahia$cmp$, $cmp$Umuojima, Abia State$cmp$, 'parish'),
  ($cmp$St Peter's, Asa Amator$cmp$, $cmp$Asa Amator, Abia State$cmp$, 'parish'),
  ($cmp$St Vincent Ferrer, Umuojima$cmp$, $cmp$Umuode Road, Aba, Abia State$cmp$, 'parish'),
  ($cmp$St. Ambrose, Ogbor-Hill$cmp$, $cmp$P.O. Box 676, Aba, Abia State$cmp$, 'parish'),
  ($cmp$St. Anthony, Nbawsi$cmp$, $cmp$P.O. Box 9, Mbawsi, Abia State$cmp$, 'parish'),
  ($cmp$St. Benedict, Ngwaukwu$cmp$, $cmp$Ngwaukwu, Abia State$cmp$, 'parish'),
  ($cmp$St. Benedict, Ntigha$cmp$, $cmp$Ntigha, Abia State$cmp$, 'parish'),
  ($cmp$St. Bernard, Ndiegoro$cmp$, $cmp$Ndiegoro, Abia State$cmp$, 'parish'),
  ($cmp$St. Dominic, Ogbor-Hill$cmp$, $cmp$P.O. Box 1050, F.H. Estate, Aba, Abia State$cmp$, 'parish'),
  ($cmp$St. Eugene, Eziukwu$cmp$, $cmp$P.O. Box 198, Aba, Abia State$cmp$, 'parish'),
  ($cmp$St. Gabriel, Nnentu$cmp$, $cmp$Nnentu, Abia State$cmp$, 'parish'),
  ($cmp$St. Gall, Itungwa$cmp$, $cmp$Itungwa, Abia State$cmp$, 'parish'),
  ($cmp$St. James, Umule$cmp$, $cmp$Umule, Abia State$cmp$, 'parish'),
  ($cmp$St. John of the Cross, Iheorji$cmp$, $cmp$P.O. Box 624, Aba, Abia State$cmp$, 'parish'),
  ($cmp$St. Joseph, Aba$cmp$, $cmp$P.O. Box 2656, Aba, Abia State$cmp$, 'parish'),
  ($cmp$St. Joseph, Umuosu$cmp$, $cmp$Umuosu, Abia State$cmp$, 'parish'),
  ($cmp$St. Jude, Amapu Ntigha$cmp$, $cmp$Amapu Ntigha, Abia State$cmp$, 'parish'),
  ($cmp$St. Jude, Ohuru$cmp$, $cmp$P.O. Box 623, Aba, Abia State$cmp$, 'parish'),
  ($cmp$St. Margaret, Umuokpoji$cmp$, $cmp$P.O. Box 6564, Aba, Abia State$cmp$, 'parish'),
  ($cmp$St. Mary, Abayi-Ariaria$cmp$, $cmp$P.O. Box 12788, Umungasi, Aba, Abia State$cmp$, 'parish'),
  ($cmp$St. Mary, Oberete$cmp$, $cmp$P.O. Box 7526, Aba, Abia State$cmp$, 'parish'),
  ($cmp$St. Michael, Umuacha$cmp$, $cmp$P.O. Box 168, Owerrinta, Abia State$cmp$, 'parish'),
  ($cmp$St. Michael, Umuezi$cmp$, $cmp$Umuezi, Abia State$cmp$, 'parish'),
  ($cmp$St. Odilia, Osokwa$cmp$, $cmp$Osokwa, Abia State$cmp$, 'parish'),
  ($cmp$St. Patrick's, Umunteke$cmp$, $cmp$Umunteke, Abia State$cmp$, 'parish'),
  ($cmp$St. Paul, Abaukwu$cmp$, $cmp$P.O. Box 3091, Aba, Abia State$cmp$, 'parish'),
  ($cmp$St. Paul, Oyigbo$cmp$, $cmp$P.O. Box 70, Oyigbo South, Rivers State$cmp$, 'parish'),
  ($cmp$St. Peter, Eziukwu$cmp$, $cmp$Eziukwu, Abia State$cmp$, 'parish'),
  ($cmp$St. Peter, Ohuhu Nsulu$cmp$, $cmp$Ohuhu Nsulu, Abia State$cmp$, 'parish'),
  ($cmp$St. Pius X, Obohia$cmp$, $cmp$Obohia, Ndoki, Abia State$cmp$, 'parish'),
  ($cmp$St. Vincent de Paul, Oyigbo$cmp$, $cmp$P.O. Box 70, Oyigbo South, Rivers State$cmp$, 'parish'),
  ($cmp$Stella Maris, Abayi$cmp$, $cmp$P.O. Box 3091, Aba, Abia State$cmp$, 'parish'),
  ($cmp$Sedes Sapientiae Chaplaincy$cmp$, $cmp$Aba, Abia State$cmp$, 'chaplaincy'),
  ($cmp$SS Paul and Silas Prison Chaplaincy$cmp$, $cmp$Aba, Abia State$cmp$, 'chaplaincy'),
  ($cmp$St Gabriel the Archangel$cmp$, $cmp$Aba, Abia State$cmp$, 'chaplaincy'),
  ($cmp$St Jude's Chaplaincy$cmp$, $cmp$Aba, Abia State$cmp$, 'chaplaincy')
) as v(name, address, kind)
join public.dioceses d on d.country = 'Nigeria' and lower(d.name) = 'aba'
where not exists (
  select 1 from public.churches c where c.diocese_id = d.id and lower(c.name) = lower(v.name)
);

-- Check: should show 79 parish, 4 chaplaincy.
select c.kind, count(*) from public.churches c join public.dioceses d on d.id = c.diocese_id
where d.country = 'Nigeria' and lower(d.name) = 'aba' group by c.kind order by c.kind;
