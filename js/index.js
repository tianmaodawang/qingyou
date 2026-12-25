// JavaScript Document
// document.domain= 'http://www.hellowtlbb.top/js/ztgame.com';
// var zonearr = [];
$(function(){
	
	//巅峰王座
	$('.con .one').king();
	$('.cking').on('click',function(){
		$('.con .one').king();	
	})
	//news 切换
	$('.navlist a').on('click',function(){
		var index = $(this).index();
		$(this).addClass('cur').siblings('a').removeClass('cur');
		$(this).parents('.tnav').siblings('.conwrap').find('.con').eq(index).show().siblings('.con').hide();
	});
	
	//荣耀榜
	$('.bestlist').find('.listtab a').on('click',function(){
		var index = $(this).index();
		$(this).addClass('cur').siblings('a').removeClass('cur');
		$(this).parents('.title').siblings('.con').find('.list').eq(index).show().siblings('.list').hide();
		$('.serverwrapper').hide(0,function(){
			$('.nicescroll-rails').hide()
		})
	});
	
	$('.bestlist').on('click','.selecttab',function(){
		if($('.serverwrapper').css('display') == 'block'){
			$('.serverwrapper').hide(0,function(){
				$('.nicescroll-rails').hide()
			})
			
		}else{
			$('.serverwrapper').show(0,function(){
				$('.serverlist').niceScroll({
					cursorcolor: "#ada18f",//#CC0071 光标颜色
					cursoropacitymax:1,
					cursoropacitymin:0.5, //改变不透明度非常光标处于活动状态（scrollabar“可见”状态），范围从1到0
					touchbehavior: false, //使光标拖动滚动像在台式电脑触摸设备
					cursorwidth: "7px", //像素光标的宽度
					cursorborder: "1px solid #ada18f", // 	游标边框css定义
					cursorborderradius: "0px",//以像素为光标边界半径
					autohidemode: false //是否隐藏滚动条
				});	
				$('.nicescroll-rails').show()
			})	
		}
			
	});
	
	//专区新闻
	var official = ['http://xzt.ztgame.com/','http://czt.ztgame.com/'],dlurl = $('.othernews').find('.conwrap .con01 ul').attr('download_url');
	$('.othernews').find('.title .btn_01').eq(0).attr({'href':dlurl});
	$('.othernews').find('.title .btn_01').eq(1).attr({'href':official[0]});
	$('.othernews').find('.listtab a').on('click',function(){
		var index = $(this).index();
		dlurl = $(this).parents('.title').siblings('.conwrap').find('.con').eq(index).find('ul').attr('download_url');
		$(this).addClass('cur').siblings('a').removeClass('cur');
		$(this).parents('.title').siblings('.conwrap').find('.con').eq(index).show().siblings('.con').hide();
		$(this).parent().siblings('.btn_01').eq(0).attr({'href':dlurl});
		$(this).parent().siblings('.btn_01').eq(1).attr({'href':official[index]});
	});
	
	
	//职业
	$('.occupation .tabwrap').find('a').on('click',function(){
		var index = $(this).index();
		$(this).addClass('cur').siblings('a').removeClass('cur');
		$(this).parents('.occutab').siblings('.con').find('.occu').eq(index).show().siblings('.occu').hide();
	});
	
	
	//玩家互动
	$('.players').find('.listtab a').on('click',function(){
		var index = $(this).index();
		$(this).addClass('cur').siblings('a').removeClass('cur');
		$(this).parents('.listtab').siblings('.cwrap').find('.con').eq(index).show().siblings('.con').hide();
	});
	
	
	//活动日历
	var mydate = new Date(),curdate = mydate.getDate(),index = curdate ==''? 0 : Math.floor(curdate/7);
	var actlength = $('.datewrap').find('.caday').length,
		actul = $('.datewrap div'),
		datewid = 35,
		maxdate = 7,
		//index = 0,
		lastlen = 0,
		left = 0;
	
	lastlen = actlength -index*maxdate;
	if(lastlen >= maxdate){
		left = 	-parseInt(datewid)*index*maxdate;
	}else{
		left = -parseInt(datewid)*((index-1)*maxdate+(actlength%maxdate));
	}
	actul.css({'width':parseInt(actlength)*parseInt(datewid),'left':left});
	
		
	$('.prevbtn').on('click',function(){
		if(index > 0){
			index--
			actul.stop().animate({
				'left':-parseInt(datewid)*index*maxdate
			},300)
		}
	});
	$('.nextbtn').on('click',function(){
		if(index < (actlength-maxdate)/maxdate){
			index++
			lastlen = actlength -index*maxdate;
			if(lastlen >= maxdate){
				left = 	-parseInt(datewid)*index*maxdate;
			}else{
				left = -parseInt(datewid)*((index-1)*maxdate+(actlength%maxdate));
			}
			actul.stop().animate({
				'left':left
			},300)
		}
	});
	
	$('.caday').on('click',function(){
		var index = $(this).index();
		$(this).addClass('cur').siblings('a').removeClass('cur');
		$(this).parents('.cadate').siblings('.actlist').find('.list').eq(index).show().siblings('.list').hide();
	});
	//左边栏视频
	require(['jquery','gplayer/main'], function($,gplayer) {
		var filesrc = [],video = [],vcover = [];
		$('.va').each(function(index, element) {
			filesrc[index] = $(this).attr('data-url');
		});
		var popupVideo = new gplayer.popupVideo({
			file:filesrc[0],
			width:800,
			height:420,
			auto:true
		});
		
		$(".big .va").on('click',function(){
			popupVideo.show(filesrc[0]);
		});
		$(".small").eq(0).find('.va').on('click',function(){
			popupVideo.show(filesrc[1]);
		});
		$(".small").eq(1).find('.va').on('click',function(){
			popupVideo.show(filesrc[2]);
		});	
		$(".videobtn").on('click',function(){
			var daturl = $(this).attr("data");
			popupVideo.show(daturl);
		});
		
		
	});
	//occu scroll
	$(".occupation .con").slider({autoPlay:true,interval:3000,speed:400});
	//hoverplus
	$('.photos .con').find('img').hoverpulse()
	
	//荣耀榜
	// $.ajax({
	// 	url:'http://act.zt.ztgame.com/gloryRank/index.php?a=zone&rand='+Math.random()+'&callback=?',
	// 	type:'post',
	// 	data:'',
	// 	dataType:"jsonp",
	// 	jsonp:"callback",
	// 	success: function(res){
	// 		if(res.ret == 0){
	// 			//alert(res.msg);
	// 			return false;
	// 		}else if(res.ret == 1){
	// 			zoneList(res.data);
	// 			for(var i = 0;i<res.data.length;i++){
	// 				zonearr[i] = res.data[i].name;	//服务器列表
	// 			}
	// 			if(zonearr[0] != ''){
	// 				var rand_zoneid = res.data[Math.floor(Math.random()*res.data.length)].zone;
					
	// 				initdata('http://act.zt.ztgame.com/gloryRank/index.php?a=power&zoneid='+rand_zoneid,1,'','战斗力');
	// 				initdata('http://act.zt.ztgame.com/gloryRank/index.php?a=dan&zoneid='+rand_zoneid,2,'','段位');
	// 				initdata('http://act.zt.ztgame.com/gloryRank/index.php?a=flower&zoneid='+rand_zoneid,3,'','鲜花');
	// 			}
	// 		};
	// 	}
	// });
	
	//选择服务器
	var currank = 0;
	
	$('.serverlist .w3').on('click','a',function(){
		$('.bestlist').find('.listtab a').each(function(index){
			if($(this).hasClass('cur')){
				currank = $(this).index()	
			}
		})
		var zoneNum = parseInt($(this).attr('zone'));
		initdata(zoneLink[currank],currank+1,zoneNum)	
		zoneSet(currank,zoneNum);
		$('.serverwrapper').hide(0,function(){
			$('.nicescroll-rails').hide()
		})
	})
})



var zoneLink = ['http://act.zt.ztgame.com/gloryRank/index.php?a=power&zoneid=','http://act.zt.ztgame.com/gloryRank/index.php?a=dan&zoneid=','http://act.zt.ztgame.com/gloryRank/index.php?a=flower&zoneid=','http://act.zt.ztgame.com/gloryRank/index.php?a=comsume&zoneid='];
function zoneList(data){
	var zonestr = '';
	for(var i = 0; i<data.length; i++){
		zonestr = zonestr + '<a href="javascript:;" zone="'+data[i].zone+'"><i class="line03"></i>'+data[i].name+'</a>'
	};
	$('.serverlist .w3').html(zonestr);
};

function initdata(url,num,zoneid,name){	
	if (name == undefined) {
		var powstr = '<li class="lt">'+$('.bestlist .list0'+num+' ul li:first').html()+'</li>';	
	} else {
		var powstr = '<li class="lt"><span class="w44">名次</span><span class="w107">玩家名字</span><span class="w134 selecttab"><em>选择服务器<i></i></em></span><span class="w60">'+name+'</span></li>';	
	}
	
	var powarr = [],i = 0,fc = ['redbg','redbg','redbg','greybg','greybg','greybg','greybg','greybg'];
	$.ajax({
		url:url+zoneid+'&rand='+Math.random()+'&callback=?',
		type:'post',
		data:'',
		dataType:"jsonp",
		jsonp:"callback",
		success: function(res){
			if(res.ret == 0){
				//alert(res.msg);
				return false;
			}else if(res.ret == 1){
				for(var n = 0;n<res.data.length;n++){
					powarr[i] = res.data[n];
					i++;
				}
				//powarr.sort(function(a,b){return b.rank - a.rank});
				for(var n = 0; n<8;n++){
					powstr = powstr + '<li class="lc"><span class="w44"><em class="'+fc[n]+'">'+(n+1)+'</em></span><span class="w107 red">'+powarr[n].name+'</span><span class="w134">'+powarr[n].zone+'</span><span class="w60">'+powarr[n].num+'</span></li>';
				};
				$('.bestlist .list0'+num).find('ul').html(powstr);	
			};
		}
	})		
}


function zoneSet(currank,zonenum){
	var powstr = '<li class="lt"><span class="w44">名次</span><span class="w107">玩家名字</span><span class="w134 selecttab"><em>选择服务器<i></i></em></span><span class="w60">战斗力</span></li>',powarr = [],i = 0,fc = ['redbg','redbg','redbg','greybg','greybg','greybg','greybg','greybg'];
	$.ajax({
		url:zoneLink[currank]+zonenum+'&rand='+Math.random()+'&callback=?',
		type:'post',
		data:'',
		dataType:"jsonp",
		jsonp:"callback",
		success: function(res){
			if(res.ret == 0){
				//alert(res.msg);
				return false;
			}else if(res.ret == 1){
				
				for(var n = 0;n<res.data.length;n++){
					powarr[i] = res.data[n];
					i++;
				}
				if(powarr.length > 0){
					//powarr.sort(function(a,b){return b.rank - a.rank});
					for(var n = 0; n<8;n++){
						powstr = powstr + '<li class="lc"><span class="w44"><em class="'+fc[n]+'">'+(n+1)+'</em></span><span class="w107 red">'+powarr[n].name+'</span><span class="w134">'+powarr[n].zone+'</span><span class="w60">'+powarr[n].num+'</span></li>';
					};
				}
				$('.bestlist .list0'+(currank+1)).find('ul').html(powstr);	
			};
		}
	})		
}
