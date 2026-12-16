/* Enhance the four static, linkable case studies with grouped series and approved plots. */
(()=>{'use strict';
if(!document.querySelector('.application-body'))return;
const ko=document.documentElement.lang==='ko',L=(a,b)=>ko?a:b,root=(ko?'../':'')+'assets/',dir=root+'results-20261214/';
const F=(v,n=0)=>v.toLocaleString('en-US',{minimumFractionDigits:n,maximumFractionDigits:n});
const vars=L(['관측 비교','출구 유량','물수지','종단 수면형','범람 평면도','수위·수온','지점별 첨두유량','염분 분포','유속 분포','염수 침입·역류','성층 시계열'],['Observed vs simulated','Outlet flow','Water balance','Water-surface profile','Flood depth','Stage & temperature','Peak flows','Salinity','Velocity','Salt intrusion & reversal','Stratification']);
const sites=L(['남강댐 유입','유역 출구','하정리','창촌리'],['Dam inflow','Outlet','Hajeong-ri','Changchon-ri']);
function action(cmd,value,label,on=false,extra=''){return '<button type="button" data-mode="'+cmd+'" data-choice="'+value+'" aria-pressed="'+on+'" '+extra+'>'+label+'</button>'}
const picks=(cmd,labels,val)=>'<div class="br-controls">'+labels.map((s,i)=>action(cmd,i,s,i===val)).join('')+'</div>';
const note=s=>'<p class="br-note">'+s+'</p>',readout=rows=>'<dl class="br-metrics">'+rows.map(([a,b])=>'<div><dt>'+a+'</dt><dd>'+b+'</dd></div>').join('')+'</dl>';
const stamp=(m,n)=>new Date(Date.parse(m.t0+'Z')+n*3600000).toISOString().slice(5,16).replace('-','/').replace('T',' ');
const dates=['2020.07.29 00 – 08.11 23','2025.07.10 00 – 07.17 00','2025.07.10 01 – 07.23 00'];
const hours=[335,168,311],areas=[4913.6875,2286.75,2281.75];
const sets=[{"t0":"2020-07-29T01:00:00","obs":[182.2,218.9,556.5,893.6,1157.1,767.0,541.9,406.0,338.0,292.2,246.2,383.8,799.1,966.0,620.6,463.5,359.9,336.2,453.1,587.1,453.2,343.6,306.4,259.8,212.5,210.7,162.0,182.4,157.2,118.3,129.8,127.4,124.9,122.2,119.6,117.0,157.4,139.3,113.4,93.9,111.9,92.4,91.6,92.0,83.3,90.1,52.6,89.7,70.7,51.7,70.3,70.1,69.8,54.4,21.7,58.6,40.0,40.1,58.6,71.5,54.4,144.4,89.1,125.5,124.8,89.2,142.7,215.9,288.6,382.3,309.6,254.6,236.5,199.3,180.7,218.0,749.4,2084.5,1902.1,931.9,751.9,1584.8,2736.9,3056.4,3128.0,2212.5,1585.6,951.6,709.5,656.6,513.0,233.5,285.8,195.9,139.6,78.9,232.2,176.2,188.3,177.7,238.2,221.9,318.2,319.7,341.5,434.0,439.3,404.3,279.3,272.6,273.4,255.4],"sim":{"600":[231.3,242.8,273.4,615.2,715.4,442.7,295.4,248.5,228.2,217.1,210.0,281.3,1130.6,769.9,325.3,241.6,218.4,206.4,488.2,747.3,345.7,244.3,217.1,210.9,191.9,177.2,171.2,163.6,158.2,155.5,192.3,194.2,164.8,149.2,143.1,138.9,136.3,132.9,129.5,125.3,123.1,119.6,116.9,114.3,112.3,109.7,107.3,105.6,102.9,101.5,99.5,97.4,95.9,94.1,92.7,90.3,89.2,87.8,86.1,86.1,155.5,335.6,256.2,134.7,103.1,102.3,117.0,418.0,783.1,406.4,196.4,149.2,134.0,125.1,121.5,270.8,1035.2,2678.3,1343.7,404.4,333.5,1358.0,2998.8,2628.4,2934.7,1830.6,1043.2,584.8,362.6,645.8,498.4,270.2,210.8,182.2,165.8,154.6,145.1,138.6,134.1,134.4,138.5,315.2,524.9,292.6,560.9,519.8,320.1,326.5,192.3,158.3,176.5,285.1],"1200":[216.8,243.3,298.7,625.6,698.7,458.7,306.7,254.9,232.9,221.0,213.9,300.8,1070.2,785.7,351.8,248.9,222.0,209.0,481.1,732.4,360.9,251.1,220.2,212.8,193.7,180.9,172.0,165.1,159.0,157.8,191.6,195.4,166.8,151.2,143.6,139.6,136.1,134.8,129.7,127.1,123.0,120.6,117.1,114.7,111.9,110.4,109.2,105.7,103.7,101.2,99.3,99.0,96.8,93.2,92.6,91.6,89.7,88.2,86.7,86.5,159.1,319.9,254.6,142.2,106.1,103.6,117.3,418.9,752.1,413.6,209.4,153.7,136.2,125.9,123.8,270.6,1009.2,2560.4,1401.7,453.7,344.8,1309.9,2940.9,2646.4,2900.9,1871.3,1069.2,594.5,385.0,629.4,502.0,283.3,215.5,184.3,168.5,157.2,146.1,138.5,135.0,135.2,140.9,318.6,496.3,311.3,548.6,511.8,338.1,315.5,202.6,161.3,182.5,282.1],"1800":[208.5,236.8,314.0,635.4,690.1,472.9,316.6,261.0,238.2,225.5,216.0,318.8,1021.4,788.4,377.1,260.1,227.1,213.1,481.0,714.9,372.8,258.0,225.1,214.4,197.2,181.5,173.2,165.5,160.6,158.5,192.1,192.7,167.0,152.5,144.9,140.8,137.3,134.3,130.9,127.0,123.8,120.3,118.0,114.2,112.6,111.3,109.8,106.8,104.0,101.3,98.8,98.7,96.6,94.7,93.5,91.8,89.9,88.2,87.5,86.8,161.3,306.2,253.4,148.3,109.3,104.1,117.2,417.9,724.0,418.3,220.8,157.7,138.1,127.4,126.2,271.1,987.1,2460.6,1436.9,502.0,359.5,1270.4,2880.4,2657.0,2873.6,1904.2,1092.4,605.9,406.7,619.8,500.5,294.7,221.0,188.1,169.8,157.7,148.4,140.4,135.8,135.9,142.7,319.9,473.9,326.1,539.0,504.2,351.2,309.6,209.3,165.2,185.4,281.4],"3600":[191.9,202.8,328.8,660.2,684.1,504.1,352.6,283.8,253.6,236.4,226.0,358.7,921.1,772.8,432.5,289.4,240.0,226.0,479.3,670.2,401.6,279.8,237.0,221.1,203.0,187.2,177.8,170.5,163.6,162.2,191.4,193.6,172.0,155.3,148.0,143.0,138.5,136.1,131.9,127.9,123.6,122.3,118.9,116.2,114.8,111.9,109.9,107.0,103.8,102.3,101.0,99.5,97.3,95.5,93.4,91.7,92.3,89.4,87.1,87.6,166.5,276.3,243.4,161.9,118.4,108.5,117.2,416.2,657.5,428.2,246.4,171.0,143.6,131.5,136.9,276.1,930.9,2221.6,1466.2,621.1,407.8,1184.6,2703.7,2657.1,2816.9,1970.1,1158.7,647.8,461.3,605.8,494.1,323.2,239.7,200.1,178.5,163.9,152.9,144.8,139.6,137.8,149.6,320.5,424.6,351.3,521.3,485.3,371.8,303.2,224.1,177.3,197.7,280.9]},"out":{"600":[1345.0,1357.8,1248.8,1232.8,1309.8,1705.1,1780.0,1548.1,1401.4,1314.2,1266.6,1232.0,1264.2,1748.6,1763.1,1617.5,1625.0,1585.6,1543.2,1572.1,1622.0,1661.5,1799.4,1797.3,1708.5,1556.0,1502.5,1473.3,1445.9,1421.0,1400.7,1387.5,1391.0,1377.0,1348.4,1323.6,1304.8,1298.1,1283.4,1265.5,1230.9,1124.6,1064.7,1047.7,1033.0,1019.8,1009.9,1010.2,964.4,918.1,904.3,891.4,879.5,862.3,796.3,766.9,757.5,736.4,701.5,691.7,684.9,684.6,857.9,1015.4,898.3,980.0,1064.3,1037.2,1216.1,1279.3,1413.4,1326.7,1194.8,1145.6,1354.0,1318.6,1282.8,1680.1,5266.4,7321.1,5582.7,7231.2,8408.1,11418.5,10650.3,10667.3,8801.2,5982.2,4972.6,4656.7,4821.5,4552.7,4067.2,3498.1,3229.1,3065.7,2913.2,2809.1,2890.8,3197.1,3058.0,3441.0,3734.3,3032.7,2568.2,2764.5,2808.4,2160.9,2008.3,2087.3,2225.5,2002.1],"1200":[1320.6,1341.5,1260.6,1244.8,1359.1,1747.6,1784.3,1578.8,1427.0,1335.5,1282.9,1247.0,1288.4,1754.5,1752.3,1636.5,1628.1,1596.1,1556.2,1578.4,1625.6,1673.4,1787.6,1798.8,1707.6,1573.4,1509.3,1476.9,1451.4,1424.1,1403.4,1391.6,1392.6,1379.8,1352.3,1325.9,1308.0,1300.1,1286.4,1266.9,1225.3,1133.5,1072.9,1050.3,1034.2,1021.8,1012.5,1007.7,965.8,926.0,905.7,892.6,881.4,860.3,801.9,770.5,758.3,734.7,705.0,693.4,686.1,693.8,855.5,992.6,915.8,977.9,1059.1,1045.9,1210.0,1290.2,1388.4,1327.8,1205.6,1156.1,1340.6,1328.6,1294.9,1725.3,5138.4,7135.3,5688.1,7162.5,8508.6,11162.7,10686.7,10628.7,8726.7,6139.5,5048.2,4709.3,4789.4,4559.6,4072.1,3540.3,3244.3,3073.7,2921.5,2813.5,2895.4,3191.2,3056.6,3443.4,3711.4,3021.3,2608.0,2764.1,2761.2,2211.0,2025.4,2092.4,2206.6,2020.5],"1800":[1308.9,1323.3,1265.8,1250.5,1400.0,1782.5,1790.9,1605.4,1453.5,1357.1,1297.7,1259.2,1307.5,1760.0,1748.8,1649.6,1633.9,1602.9,1567.7,1587.0,1630.8,1682.4,1781.3,1796.6,1709.1,1585.5,1517.9,1481.0,1454.1,1427.8,1406.8,1396.8,1394.2,1380.5,1354.5,1327.3,1311.6,1301.2,1287.8,1269.2,1223.2,1138.0,1077.6,1052.4,1037.6,1023.1,1014.5,1004.2,968.3,929.9,908.4,896.0,881.9,857.5,806.4,773.0,760.6,734.9,707.5,695.1,688.5,702.4,851.0,970.5,927.5,981.6,1052.0,1050.8,1204.9,1298.3,1374.3,1323.5,1213.3,1163.7,1331.9,1333.8,1301.4,1775.7,5031.8,6933.9,5776.8,7117.0,8572.9,10929.3,10724.3,10578.4,8670.2,6277.7,5129.3,4761.0,4777.1,4556.2,4083.3,3578.9,3264.9,3080.7,2930.0,2821.0,2901.5,3180.1,3059.4,3447.1,3682.9,3019.9,2645.8,2763.9,2720.9,2251.1,2047.5,2097.0,2194.0,2032.4],"3600":[1283.5,1250.2,1258.8,1262.2,1461.2,1841.4,1838.1,1675.6,1521.6,1415.3,1347.0,1303.5,1365.3,1772.7,1757.9,1674.5,1653.2,1625.7,1598.0,1608.9,1647.7,1701.3,1772.3,1786.2,1715.5,1613.1,1538.5,1495.5,1464.1,1438.2,1418.5,1407.3,1400.9,1385.3,1360.5,1336.7,1317.0,1305.0,1293.0,1268.6,1218.8,1151.8,1094.8,1062.0,1043.3,1029.6,1017.0,1001.3,971.0,938.3,913.9,899.0,884.7,856.5,813.9,780.5,759.7,736.7,713.7,700.0,692.3,726.4,844.4,931.2,936.7,986.0,1041.2,1062.1,1202.5,1301.5,1344.2,1306.4,1224.2,1187.0,1320.6,1335.7,1322.8,1909.5,4763.2,6387.0,5912.5,7053.2,8637.5,10389.6,10756.3,10422.9,8570.6,6563.0,5376.9,4922.5,4795.1,4551.3,4119.8,3664.6,3334.5,3118.1,2957.9,2844.9,2920.4,3157.1,3070.6,3446.6,3604.8,3039.1,2743.8,2764.6,2645.3,2313.8,2112.8,2121.7,2179.5,2052.9]},"stats":{"600":{"rmse":199.53,"nse":0.888,"diff":-5.0,"stage":10.38,"p":247,"q":252,"r":249},"1200":{"rmse":185.21,"nse":0.903,"diff":-5.0,"stage":10.33,"p":247,"q":252,"r":249},"1800":{"rmse":174.68,"nse":0.914,"diff":-5.0,"stage":10.28,"p":247,"q":252,"r":249},"3600":{"rmse":157.57,"nse":0.93,"diff":1.0,"stage":10.17,"p":253,"q":252,"r":254}},"wb":[2853656434.5,2758188800.02,95467870.41,-235.94],"loc":[[24.735,25.816],[87.963,73.992]],"span":94.5,"aspect":0.72553},{"t0":"2025-07-10T01:00:00","obs":[11.9,11.9,11.9,14.7,8.6,13.1,13.6,16.2,5.2,13.2,8.6,10.7,5.1,9.2,5.7,9.7,9.6,8.1,18.8,0.8,5.8,5.3,15.9,5.8,7.1,5.3,26.0,10.0,8.0,43.7,65.8,42.6,59.7,52.1,52.1,49.1,51.2,75.1,59.9,55.9,51.5,36.5,45.0,39.0,24.9,18.5,25.8,27.6,24.2,25.6,29.6,28.1,32.7,31.7,31.0,25.2],"sim":{"600":[38.8,36.5,32.0,29.4,28.5,28.2,28.1,28.0,27.5,27.7,27.4,26.9,27.1,26.7,26.5,26.2,26.3,25.9,25.6,25.7,25.4,25.0,24.9,24.7,24.5,24.3,24.3,24.0,23.9,24.3,46.8,99.3,103.4,123.9,75.4,42.4,34.5,32.3,31.8,32.5,31.3,30.6,29.7,29.2,30.1,32.3,33.4,31.3,30.3,28.9,28.1,27.7,38.8,68.4,62.0,49.8],"1200":[35.7,34.6,30.5,29.0,28.5,29.2,28.3,28.0,28.1,27.6,27.4,27.9,27.3,26.7,26.8,26.8,26.7,25.9,25.7,25.6,25.6,25.4,25.5,24.8,24.7,24.5,24.2,24.1,23.9,24.6,46.7,97.2,104.2,120.9,76.1,44.4,34.6,33.4,32.1,32.2,31.6,31.2,30.2,29.2,29.6,32.3,34.1,31.4,30.3,28.9,28.2,28.1,39.5,67.0,61.9,49.5],"1800":[34.0,34.4,29.2,28.3,28.8,28.8,28.8,28.4,27.8,28.0,28.1,27.4,27.7,26.9,27.0,26.8,27.2,26.1,25.9,25.8,25.9,25.6,25.3,25.3,24.9,24.4,24.6,24.2,24.1,24.6,46.6,95.0,104.4,117.5,76.5,46.1,36.4,33.4,32.4,32.5,32.3,30.6,29.9,30.1,29.9,32.3,33.6,31.3,30.7,29.8,28.6,28.0,39.9,65.7,60.9,49.2],"3600":[33.2,29.7,30.2,26.7,27.7,28.6,28.3,28.9,29.0,28.4,28.6,28.3,28.2,27.4,27.1,27.2,26.5,26.3,27.0,27.1,26.9,26.0,25.7,25.3,25.6,25.2,24.5,24.2,24.4,24.9,46.6,89.1,102.7,109.5,76.8,49.7,37.7,34.0,33.2,32.6,32.2,31.0,31.1,30.9,30.8,32.9,34.2,32.1,31.3,30.0,28.7,28.5,40.4,62.7,59.8,49.5]},"out":{"600":[4.7,4.7,4.7,43.0,85.0,85.2,73.8,7.9,4.5,4.5,4.7,74.5,85.2,85.2,45.3,4.8,4.7,4.5,48.3,85.5,85.7,69.1,5.3,4.7,4.5,4.4,46.8,85.5,85.1,70.3,5.9,4.3,3.9,3.9,47.3,85.3,85.3,70.0,5.9,4.7,4.5,4.4,48.5,86.3,86.4,68.3,4.6,4.6,4.5,4.3,48.2,86.1,84.7,92.8,105.4,105.5],"1200":[4.7,4.7,4.7,42.9,85.0,85.2,73.9,8.0,4.5,4.5,4.7,74.3,85.2,85.2,45.4,4.8,4.7,4.5,48.1,85.5,85.7,69.3,5.3,4.7,4.5,4.4,46.7,85.5,85.1,70.5,6.0,4.3,3.9,3.9,47.1,85.3,85.3,70.1,6.0,4.7,4.5,4.4,48.4,86.3,86.4,68.5,4.6,4.6,4.5,4.3,48.0,86.1,84.7,92.7,105.4,105.5],"1800":[4.7,4.7,4.7,39.9,85.0,85.2,75.8,9.0,4.5,4.5,4.7,71.4,85.2,85.2,48.3,4.8,4.7,4.6,45.2,85.5,85.7,72.0,5.5,4.7,4.5,4.4,43.7,85.5,85.1,72.9,6.4,4.3,3.9,3.9,44.2,85.3,85.3,72.6,6.4,4.7,4.5,4.4,45.4,86.3,86.3,71.4,4.7,4.6,4.5,4.3,45.0,86.1,84.8,91.9,105.4,105.5],"3600":[4.7,4.7,4.7,34.1,85.0,85.2,79.6,11.2,4.6,4.5,4.7,65.5,85.2,85.3,54.2,4.8,4.7,4.6,39.3,85.4,85.7,77.4,6.0,4.7,4.5,4.4,37.8,85.5,85.1,77.8,7.4,4.3,3.9,3.9,38.2,85.3,85.3,77.6,7.3,4.7,4.5,4.4,39.4,86.3,86.3,77.3,4.9,4.5,4.6,4.4,39.0,86.1,85.1,90.2,105.4,105.5]},"stats":{"600":{"rmse":26.88,"nse":-0.352,"diff":-15.0,"stage":1.13,"p":100,"q":115,"r":165},"1200":{"rmse":26.52,"nse":-0.316,"diff":-16.0,"stage":1.13,"p":99,"q":115,"r":165},"1800":{"rmse":26.16,"nse":-0.28,"diff":-16.0,"stage":1.13,"p":99,"q":115,"r":165},"3600":{"rmse":25.37,"nse":-0.205,"diff":-16.0,"stage":1.13,"p":99,"q":115,"r":165}},"wb":[105599729.01,25549236.55,80050534.69,-42.24],"loc":[[74.088,86.478],[74.088,87.107]],"span":68.5,"aspect":0.86164},{"wb":[1297958738.38,831755466.56,466203676.58,-404.75],"peaks":[["남강댐 유입",15927.88,"07/19 15:00"],["유역 출구",5388.07,"07/19 18:00"],["산청군 하정리",5636.55,"07/19 14:00"],["산청군 창촌리",3382.07,"07/19 16:00"]],"loc":[[74.63,87.621],[75.0,87.621],[69.815,65.113],[55.741,72.83]],"span":67.5,"aspect":0.86817}];

function install(id,k){
 const c=document.querySelector('#case-'+id+' .application-body');if(!c)return;
 const m=sets[k],tabs=[[0,1,2,3,4,5],[0,1,2],[6,2],[7,8,9,10]][k];
 let tab=tabs[0],dt=1200,zoom=0,si=0,unit=0,frame=0,cursor=null,peakStart=0;
 const app=document.createElement('div');app.className='br';
 const archive=document.createElement('details');archive.className='br-archive';
 archive.innerHTML='<summary>'+L('기존 결과 그림과 검증 범위','Reference plots and verification scope')+'</summary>';
 const first=c.querySelector('p');first.after(app);
 while(app.nextElementSibling&&!app.nextElementSibling.matches('.resource-links'))archive.append(app.nextElementSibling);
 app.after(archive);
 function map(){
  const caption=L('유역도','Basin map');
  const labels=sites.slice();if(!k)labels[0]=L('섬진강댐','Seomjin Dam');
  const markers=m.loc.map(([x,y],j)=>'<div class="br-place" style="left:'+x+'%;top:'+y+'%">'+action('pin',j,labels[j],false,'class="br-pin br-p'+j+'"')+'</div>').join('');
  return '<aside class="br-map"><strong>'+caption+' · '+[250,500,250][k]+' m</strong><div><span>N ↑</span><div class="br-terrain" style="--ratio:'+m.aspect+'"><img src="'+dir+'basin-'+k+'.jpg" loading="lazy" alt="'+L('지형 음영과 누적면적별 하천망','Relief and drainage network')+'">'+markers+'<div class="br-scale" style="width:'+2000/m.span+'%">20 km</div></div></div>'+note(L('음영은 지형, 파란 선은 상류 면적 10 km² 이상인 흐름 경로입니다.','Relief and flow paths draining at least 10 km².'))+'</aside>'
 }
 function hydroTitle(){return tab===0?L((k?'남강댐':'섬진강댐')+' 유입량', (k?'Namgang':'Seomjin')+' Dam inflow'):L('유역 출구 모의유량','Simulated basin outlet')}
 function hydroControls(){
  return '<div class="br-controls"><label>'+L('계산 간격','Model step')+' <select aria-label="'+L('계산 간격','Model step')+'">'+[600,1200,1800,3600].map(t=>'<option value="'+t+'" '+(dt===t?'selected':'')+'>'+F(t)+' s</option>').join('')+'</select></label>'+picks('zoom',L(['전체','첨두 48시간'],['Full','Peak 48 h']),zoom)+'</div>'+note(L('저장된 시험 결과를 전환합니다. 위의 실행시간은 1,200초 기준입니다.','Switch between existing runs. The timing above applies to 1,200 s.'));
 }
 function hydro(){
  const obs=tab===0,s=m.stats[dt],d=obs?m.sim[dt]:m.out[dt],b=obs?m.obs:[],n=d.length,pk=obs?s.q:s.r;
  const start=zoom?peakStart:0,end=zoom?start+15:n-1;
  const selected=cursor!==null&&cursor>=start&&cursor<=end?cursor:Math.floor(pk/3);
  const series=d.slice(start,end+1).concat(b.slice(start,end+1)),mx=Math.max(1,...series),tick=Math.pow(10,Math.floor(Math.log10(mx/4))),top=4*tick*Math.ceil(mx/4/tick);
  const left=68,rgt=654,bottom=228,X=j=>left+(j-start)*(rgt-left)/(end-start),Y=v=>bottom-v*186/top;
  const axis=(x,y,s,align='middle')=>'<text x="'+x+'" y="'+y+'" text-anchor="'+align+'">'+s+'</text>';
  const line=(a,o)=>'<polyline fill="none" stroke="'+(o?'#ab4919':'#00679b')+'" stroke-width="3.5" '+(o?'stroke-dasharray="7 4"':'')+' points="'+a.slice(start,end+1).map((v,j)=>X(j+start).toFixed(2)+','+Y(v).toFixed(2)).join(' ')+'"/>';
  const last=j=>Math.min(hours[k]-1,j*3+2);
  const key=L('모의','Model'),ref=L('관측','Observed');
  let svg=axis(left,20,'m³/s','start')+axis(rgt,20,L('구간 종료 시각','Interval end')+' · KST','end');
  for(let j=0;j<=4;j++){const y=Y(top*j/4);svg+='<path d="M68 '+y+'H654" stroke="#c8d9e2"/>'+axis(61,y+6,F(top*j/4,top<4?2:top<40?1:0),'end')}
  for(let j=0;j<=3;j++){const h=start+Math.round(j*(end-start)/3);svg+=axis(X(h),258,stamp(m,last(h)).slice(0,8)+'h',j===0?'start':j===3?'end':'middle')}
  const stats=obs?readout([['RMSE',F(s.rmse,2)+' m³/s'],['NSE',F(s.nse,3)],[L('첨두 시차','Peak lag'),(s.diff>0?'+':'')+s.diff+' h']]):readout([[L('시간별 모의 첨두 시각','Hourly peak time'),stamp(m,s.r)+' KST'],[L('모의기간','Duration'),hours[k]+' h']]);
  const details=obs?note(L('시간별 '+hours[k]+'쌍으로 계산한 유입량 지표입니다. 첨두 시차는 모의 시각에서 관측 시각을 뺀 값입니다. 관측값 0인 '+(k?25:2)+'건을 포함하며 0값의 의미는 확인이 필요합니다.','Inflow scores use '+hours[k]+' hourly pairs. Peak lag is simulated minus observed time. The '+(k?25:2)+' reported zeros are included and require quality review.'))+note(k?L('NSE가 음수입니다. 이 기간에는 관측 평균을 적용할 때보다 모의값의 제곱오차 합이 큽니다.','Negative NSE indicates more squared error than using the observed mean during this period.'):L('별도 수위 비교의 RMSE는 '+F(s.stage,2)+' m입니다. 초기 수위와 저류량의 일관성을 점검해야 합니다.','Stage RMSE is '+F(s.stage,2)+' m. The initial stage and storage need a consistency check.')):note(L('출구 유량은 댐 유입량과 다른 지점의 모의 결과입니다.','The basin outlet and dam inflow refer to different locations.'));
  return '<div class="br-legend"><b>━ '+key+'</b>'+(obs?'<b>┄ '+ref+'</b>':'')+L('3시간 평균','3 h means')+(!zoom&&!k?L(' (마지막 2시간)',' (last bin 2 h)'):'')+'</div><svg class="br-chart" role="img" aria-label="'+hydroTitle()+'" viewBox="0 0 675 270">'+svg+line(d,false)+(obs?line(b,true):'')+'<path class="br-hair" stroke="#18374a" stroke-dasharray="4 2"/><circle r="5" fill="#00679b"/>'+(obs?'<circle r="5" fill="#ab4919"/>':'')+'</svg><input type="range" min="'+start+'" max="'+end+'" value="'+selected+'" aria-label="'+L('시각 선택','Select time')+'"><div class="br-read"></div>'+stats+details;
 }
 function track(){
  const range=app.querySelector('input'),svg=app.querySelector('svg'),lo=+range.min,hi=+range.max;
  const a=tab===0?m.sim[dt]:m.out[dt],b=tab===0?m.obs:[],mx=Math.max(1,...a.slice(lo,hi+1),...b.slice(lo,hi+1)),tick=10**Math.floor(Math.log10(mx/4)),top=4*tick*Math.ceil(mx/4/tick);
  function move(){
   let j=+range.value,x=68+(j-lo)*586/(hi-lo);
   svg.querySelector('.br-hair').setAttribute('d','M'+x+' 35V228');
   svg.querySelectorAll('circle').forEach((el,i)=>{el.setAttribute('cx',x);el.setAttribute('cy',228-(i?b[j]:a[j])*186/top)});
   const s=stamp(m,Math.min(hours[k]-1,j*3+2))+' KST  ·  '+L('모의 ','Model ')+F(a[j],1)+(b.length?L('  /  관측 ','  /  Observed ')+F(b[j],1):'')+' m³/s';
   app.querySelector('.br-read').textContent=s;range.setAttribute('aria-valuetext',s)
  }
  function selectTime(){cursor=+range.value;move()}
  range.oninput=selectTime;move();
  svg.onpointerdown=e=>{const rect=svg.getBoundingClientRect();range.value=lo+Math.round(((e.clientX-rect.left)/rect.width*675-68)*(hi-lo)/586);selectTime()};
 }
 function balanceControls(){
  return '<h4>'+L('유역 물수지','Basin water balance')+' · '+hours[k]+' h</h4>'+picks('unit',L(['백만 m³','평균 수심 mm'],['Million m³','Mean depth mm']),unit);
 }
 function balance(){
  const [r,o,s,res]=m.wb,div=unit?areas[k]*1000:1e6;
  const labels=L(['유역 강우','출구 유출','저류량 변화'],['Precipitation','Outflow','Storage change']);
  return [r,o,s].map((v,j)=>'<div class="br-volume"><span>'+labels[j]+'</span><strong>'+F(v/div,3)+'</strong></div><div class="br-bar"><i style="width:'+v/r*100+'%;background:'+['#23475f','#0874ab','#14806e'][j]+'"></i></div>').join('')+readout([[L('계산 잔차','Residual'),F(res,2)+' m³'],[L('강우량 대비','Of rainfall'),F(100*res/r,6)+'%']])+note(L('이 시험에서 잔차는 강우 체적에서 출구 유출체적과 저류량 변화를 뺀 값입니다. 시간단계별 적분값을 사용하며 막대는 반올림했습니다.','For this run the residual is precipitation minus outflow minus storage change. It uses step-integrated volumes before display rounding.'))
 }
 function peaks(){
  return '<h4>'+L('2025년 7월 19일 시간별 모의 첨두','Hourly simulated peaks on 19 July 2025')+'</h4>'+m.peaks.map((r,j)=>action('station',j,sites[j]+' · '+r[2].slice(6)+' KST <b>'+F(r[1],2)+' m³/s</b><i style="width:'+90*r[1]/m.peaks[0][1]+'%"></i>',si===j,'class="br-station"')).join('')+note(L('지점 선택 시 유역도에서 위치를 확인할 수 있습니다. 댐과 출구는 인접해 선택한 지점만 표시합니다. 이 시험은 동일 기간 관측자료와의 비교를 포함하지 않습니다.','Select a station to locate it on the map. Closely spaced dam and outlet markers alternate. This run has no matched observation comparison.'))
 }
 function images(controlsOnly=false){
  const f=frame;let src='',buttons='',intro='',desc='',facts='';
  if(tab===3||tab===4){
   const pro=tab===3;
   intro=L('별도 1D–2D 국부관성 연계시험 · 71시간 40분에 중지한 시험의 저장 결과입니다. 335시간 운동파 시험과 조건이 다르며 관측 검증은 포함하지 않습니다.','Separate coupled 1D–2D local-inertia test stopped at 71 h 40 min. These saved frames are independent of the 335 h kinematic-wave benchmark and were not validated against observations.');
   buttons=picks('frame',pro?['0 h','35 h','70 h']:['0 h','36 h','71 h',L('71 h 확대','71 h detail')],f);
   src=dir+(pro?['pro0','viewer-profile-computed','pro70']:['fl0','fl36','fl71','viewer-flood-depth-detail'])[f]+'.png';
   desc=pro?L('왼쪽이 하류입니다. 파란색과 녹색은 하상고, 주황색과 빨간색은 계산 수위입니다. 일부 하상 형상은 단면 자료와 추가 대조가 필요합니다.','Downstream is on the left. Blue and green show bed elevations, orange and red show computed stage. Some bed features need further checks against cross sections.'):L('수심 범례는 시각별로 다릅니다. 아래 통계는 확대 여부와 관계없이 전체 범람 계산영역 기준입니다.','Depth scales vary by frame. Statistics cover the entire floodplain domain even when viewing a detail.');
   facts=readout(pro?[[L('본류 단면','Main sections'),'459'],[L('지류 단면','Tributary sections'),'89'],[L('경과시간','Elapsed'),[0,35,70][f]+' h']]:[[L('활성 격자','Active cells'),'184,384'],[L('수심이 양수인 격자','Wet cells'),['0','6,176','7,168','7,168'][f]],[L('최대 수심','Maximum depth'),['0','5.078','5.404','5.404'][f]+' m']]);
  }else if(tab===5){
   intro=L('별도 12시간 수온 연계시험입니다. 운동파 유출추적에 이어 1D 동역학파와 하천수온을 계산했습니다.','Independent 12 h test of 1D dynamic-wave hydraulics and river temperature following kinematic-wave routing.');
   buttons=picks('frame',L(['수위 평면도','지점 시계열'],['Stage map','Station series']),f);
   src=dir+(f?'seomjin-station-'+(ko?'ko':'en')+'.svg':'seomjin-viewer-map.png');
   desc=L('연속 모의와 6시간 후 재시작한 모의의 수위, 유입량, 수온을 비교했습니다. 36개 값이 일치했습니다. 수위 시계열은 첫 시각 대비 변화량입니다.','The continuous and 6 + 6 h runs matched for 36 values across stage, inflow and temperature. The stage series shows change from its initial value.');
  }else{
   src=[root+'results-20261130/estuary-research-salinity.png',root+'results-20261130/estuary-research-velocity.png',dir+'nakdong-peak-events.png',dir+'nakdong-stratification.png'][tab-7];
   intro=L('좌안 근사 지형과 합성 외해 경계조건을 사용한 72시간 연구계산입니다. 실제 하구 전체 단면과 관측자료에 대한 검증은 별도입니다.','The 72 h study used approximate left-bank geometry and a synthetic offshore boundary. Full-section and field validation are separate tasks.');
   desc=L(['24, 48, 72시간의 염분 분포입니다. 왼쪽은 전체 구간, 오른쪽은 하구 확대도입니다.','양의 유속은 하류 방향, 음의 유속은 상류 방향입니다. 같은 시각의 표층과 저층을 비교합니다.','28시간과 67시간의 염수 침입 범위와 저층 역류를 비교합니다.','72시간 동안 염수 침입 거리와 상·하층의 밀도 차이가 어떻게 변했는지 보여 줍니다.'],['Salinity at 24, 48 and 72 h. Full reach at left, estuary detail at right.','Positive velocities point downstream. Compare surface and bottom flow at matching times.','Compare salt intrusion and bottom flow reversal at 28 and 67 h.','Intrusion length and the surface-to-bottom density difference over 72 h.'])[tab-7];
  }
  if(controlsOnly)return '<h4>'+vars[tab]+'</h4>'+note(intro)+buttons;
  const title=vars[tab]+' · '+desc;
  return '<a class="br-image" data-enlarge data-caption="'+title+'" href="'+src+'"><img src="'+src+'" alt="'+title+'">'+L('그림 확대','Enlarge')+' ↗</a>'+facts+note(desc)
 }
 // The tabs, map and active controls stay mounted while the result changes.
 const plain=t=>t<3||t===6;
 app.innerHTML='<div class="br-tabs" role="group" aria-label="'+L('결과 선택','Choose result')+'">'+tabs.map(t=>action('tab',t,vars[t],t===tab)).join('')+'</div>';
 const date=document.createElement('div'),layout=document.createElement('div'),panel=document.createElement('div');
 date.className='br-date';panel.className='br-panel';
 if(k!==3)layout.innerHTML=map();
 const terrain=layout.querySelector('.br-map');
 layout.append(panel);app.append(date,layout);
 function mark(mode,value){
  for(const b of app.querySelectorAll('[data-mode="'+mode+'"]'))b.setAttribute('aria-pressed',String(+b.dataset.choice===value));
 }
 function updateStation(){
  const active=tab===6?si:tab===1?1:0;
  mark('pin',active);mark('station',si);
  for(const pin of layout.querySelectorAll('.br-pin')){
   const n=+pin.dataset.choice;
   // Nearby dam and outlet markers overlap on the Namgang maps.
   if(k===1)pin.parentElement.hidden=n!==active;
   if(k===2&&n<2)pin.parentElement.hidden=n!==(active===1?1:0);
  }
 }
 function updateResult(){
  if(plain(tab))date.textContent=dates[k]+' KST · '+hours[k]+' h · DT '+F(tab<2?dt:1200)+' s';
  const result=panel.querySelector('.br-result');
  if(!result)return;
  result.innerHTML=tab<2?hydro():tab===2?balance():images();
  if(tab<2)track();
 }
 function peakWindow(){
  const pk=tab===0?m.stats[dt].q:m.stats[dt].r;
  return Math.min(m.sim[dt].length-16-(k===0?1:0),Math.max(0,Math.floor(pk/3)-8));
 }
 function showTab(){
  if(tab<2&&zoom)peakStart=peakWindow();
  mark('tab',tab);
  layout.classList.toggle('br-layout',plain(tab));
  date.hidden=!plain(tab);
  if(terrain)terrain.hidden=!plain(tab);
  let controls;
  if(tab<2){
   const title=hydroTitle();
   controls='<h4>'+title+'</h4>'+hydroControls();
  }else if(tab===2)controls=balanceControls();
  else if(tab===6)controls=peaks();
  else controls=images(true);
  panel.innerHTML=controls+(tab===6?'':'<div class="br-result"></div>');
  updateStation();updateResult();
 }
 app.onclick=e=>{
  const btn=e.target.closest('button[data-mode]');if(!btn)return;
  const key=btn.dataset.mode,n=+btn.dataset.choice;
  if(key==='tab'||key==='pin'||key==='station'){
   const next=key==='tab'?n:k===2?6:n;
   if(key!=='tab'&&k===2)si=n;
   if(next===tab){updateStation();return}
   tab=next;frame=0;showTab();return;
  }
  if(btn.getAttribute('aria-pressed')==='true')return;
  if(key==='zoom'){
   zoom=n;
   if(zoom)peakStart=peakWindow();
  }
  if(key==='frame')frame=n;
  if(key==='unit')unit=n;
  mark(key,n);updateResult();
 };
 app.onchange=e=>{
  if(!e.target.matches('select')||dt===+e.target.value)return;
  cursor=+panel.querySelector('input[type="range"]').value;
  dt=+e.target.value;updateResult();
 };
 showTab()
}
['seomjin','namgang500','namgang250','nakdong'].forEach(install);
const stop=()=>document.querySelectorAll('.practice-note video').forEach(v=>{if(!v.closest('details').open||v.closest('.capability').hidden)v.pause()});
window.addEventListener('hashchange',stop);
document.querySelectorAll('.practice-note video').forEach(v=>v.closest('details').addEventListener('toggle',stop));
})();
