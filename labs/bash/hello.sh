if [ -d "project-check.sh" ];then
echo "Project directory exists"
else 
echo "Doesnt exist 1"
fi

if [ -f "package.json" ];then
echo "Package json exists"
else 
echo "Doesnt exist 2"
fi
if [ -d "node_modules" ];then
echo "Node Modules exists"
else 
echo "Doesnt exist 3"
fi

